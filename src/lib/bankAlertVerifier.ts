import { google } from "googleapis";
import { Db, ObjectId } from "mongodb";
import { ensureDonationIndexes, getNextInvoiceNumber } from "@/lib/donationStore";

const CHECK_COOLDOWN_MS = 3000;
const CLOCK_SKEW_BUFFER_MS = 2 * 60 * 1000;
const lastCheckByDonation = new Map<string, number>();

export interface VerifyResult {
  verified: boolean;
  checked: boolean;
  reason?: string;
  upiRef?: string;
  paidAt?: Date;
  invoiceNumber?: string;
}

function isGmailConfigured(): boolean {
  const clientId = process.env.GMAIL_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.GMAIL_CLIENT_SECRET?.trim() || "";
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN?.trim() || "";

  if (!clientId || !clientSecret || !refreshToken) return false;
  if (
    clientId.startsWith("your-") ||
    clientSecret.startsWith("your-") ||
    refreshToken.startsWith("your-")
  ) {
    return false;
  }
  return true;
}

function decodeBase64Url(data?: string | null): string {
  if (!data) return "";
  const normalized = data.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf8");
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMessageText(payload: any): string {
  if (!payload) return "";

  const parts: string[] = [];
  if (payload.body?.data) {
    const decoded = decodeBase64Url(payload.body.data);
    parts.push(payload.mimeType === "text/html" ? stripHtml(decoded) : decoded);
  }

  if (Array.isArray(payload.parts)) {
    for (const part of payload.parts) {
      parts.push(extractMessageText(part));
    }
  }

  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

function parseCreditAlert(subject: string, bodyText: string): {
  isCredit: boolean;
  amounts: number[];
  utr?: string;
} {
  const combined = `${subject} ${bodyText}`;
  const lower = combined.toLowerCase();

  const hasCreditKeyword =
    /\b(credited|credit\s+alert|received|deposited|payment\s+received)\b/i.test(combined);
  const isDebitOnly =
    /\bdebited\b/i.test(lower) && !/\bcredited\b/i.test(lower) && !/\breceived\b/i.test(lower);

  if (!hasCreditKeyword || isDebitOnly) {
    return { isCredit: false, amounts: [] };
  }

  const amounts = new Set<number>();
  const currencyRegex = /(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/gi;
  let match: RegExpExecArray | null;
  while ((match = currencyRegex.exec(combined)) !== null) {
    const val = Number(match[1].replace(/,/g, ""));
    if (Number.isFinite(val) && val > 0) {
      amounts.add(Number(val.toFixed(2)));
    }
  }

  // Fallback for alerts that write "credited with 500.00" without currency prefix
  const fallbackRegex = /(?:credited(?:\s+with|\s+by)?|received)\s*(?:rs\.?|inr|₹)?\s*([0-9,]+(?:\.[0-9]{1,2})?)/gi;
  while ((match = fallbackRegex.exec(combined)) !== null) {
    const val = Number(match[1].replace(/,/g, ""));
    if (Number.isFinite(val) && val > 0) {
      amounts.add(Number(val.toFixed(2)));
    }
  }

  const utrLabeled = combined.match(
    /(?:utr|upi\s*ref(?:\s*no\.?)?|ref(?:erence)?(?:\s*no\.?)?|rrn|txn\s*id)[^0-9]{0,16}(\d{12})\b/i
  );
  const utrFallback = combined.match(/\b(\d{12})\b/);
  const utr = utrLabeled?.[1] || utrFallback?.[1];

  return {
    isCredit: true,
    amounts: Array.from(amounts),
    utr,
  };
}

export async function tryVerifyDonationFromGmail(
  db: Db,
  doc: {
    _id: ObjectId;
    payableAmount?: number;
    amount: number;
    createdAt?: Date;
    status?: string;
  }
): Promise<VerifyResult> {
  if (!isGmailConfigured()) {
    return { verified: false, checked: false, reason: "gmail_not_configured" };
  }

  const donationId = doc._id.toString();
  const nowMs = Date.now();
  const lastChecked = lastCheckByDonation.get(donationId) || 0;
  if (nowMs - lastChecked < CHECK_COOLDOWN_MS) {
    return { verified: false, checked: false, reason: "throttled" };
  }
  lastCheckByDonation.set(donationId, nowMs);

  const targetAmount = Number(Number(doc.payableAmount ?? doc.amount).toFixed(2));
  const minEmailTimeMs =
    (doc.createdAt ? new Date(doc.createdAt).getTime() : nowMs - 15 * 60 * 1000) -
    CLOCK_SKEW_BUFFER_MS;

  const oauth2Client = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET
  );
  oauth2Client.setCredentials({
    refresh_token: process.env.GMAIL_REFRESH_TOKEN,
  });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });
  const userId = process.env.GMAIL_USER?.trim() || "me";

  const listRes = await gmail.users.messages.list({
    userId,
    q: "newer_than:1d (credited OR received OR UPI OR UTR)",
    maxResults: 20,
  });

  const messages = listRes.data.messages || [];
  if (messages.length === 0) {
    return { verified: false, checked: true, reason: "no_recent_alerts" };
  }

  await ensureDonationIndexes(db);
  const donations = db.collection("donations");

  for (const item of messages) {
    if (!item.id) continue;

    // Skip if this email already verified another donation
    const alreadyUsedByEmail = await donations.findOne(
      { verifiedEmailId: item.id },
      { projection: { _id: 1 } }
    );
    if (alreadyUsedByEmail) continue;

    const msgRes = await gmail.users.messages.get({
      userId,
      id: item.id,
      format: "full",
    });

    const internalDateMs = Number(msgRes.data.internalDate || 0);
    if (internalDateMs && internalDateMs < minEmailTimeMs) {
      continue;
    }

    const headers = msgRes.data.payload?.headers || [];
    const subject =
      headers.find((h) => h.name?.toLowerCase() === "subject")?.value || "";
    const bodyText = extractMessageText(msgRes.data.payload) || msgRes.data.snippet || "";

    const parsed = parseCreditAlert(subject, bodyText);
    if (!parsed.isCredit) continue;

    const amountMatches = parsed.amounts.some((amt) => Math.abs(amt - targetAmount) < 0.005);
    if (!amountMatches) continue;

    if (parsed.utr) {
      const alreadyUsedByUtr = await donations.findOne(
        { upiRef: parsed.utr },
        { projection: { _id: 1 } }
      );
      if (alreadyUsedByUtr) continue;
    }

    const paidAt = internalDateMs ? new Date(internalDateMs) : new Date();
    const invoiceNumber = await getNextInvoiceNumber(db, paidAt);
    const upiRef = parsed.utr || `UPI-${item.id.slice(-8).toUpperCase()}`;

    const updated = await donations.findOneAndUpdate(
      { _id: doc._id, status: "pending" },
      {
        $set: {
          status: "paid",
          paid: true,
          paidAt,
          upiRef,
          verifiedEmailId: item.id,
          verifiedBy: "gmail_alert",
          invoiceNumber,
        },
      },
      { returnDocument: "after" }
    );

    if (updated) {
      return {
        verified: true,
        checked: true,
        upiRef,
        paidAt,
        invoiceNumber,
      };
    }
  }

  return { verified: false, checked: true, reason: "no_matching_alert" };
}
