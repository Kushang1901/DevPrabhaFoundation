import { google, gmail_v1 } from "googleapis";

export interface GmailAlertMessage {
  messageId: string;
  subject: string;
  from: string;
  bodyText: string;
  receivedAt: Date;
}

function getGmailClient() {
  const clientId = process.env.GMAIL_CLIENT_ID;
  const clientSecret = process.env.GMAIL_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Gmail API credentials (GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN) are missing.");
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  return google.gmail({ version: "v1", auth: oauth2Client });
}

function decodeBase64Url(data?: string | null): string {
  if (!data) return "";
  const normalized = data.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf-8");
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

function extractBodyText(payload?: gmail_v1.Schema$MessagePart): string {
  if (!payload) return "";

  if (payload.mimeType === "text/plain" && payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }

  if (payload.parts && payload.parts.length > 0) {
    for (const part of payload.parts) {
      if (part.mimeType === "text/plain" && part.body?.data) {
        return decodeBase64Url(part.body.data);
      }
    }
    for (const part of payload.parts) {
      const nested = extractBodyText(part);
      if (nested) return nested;
    }
  }

  if (payload.mimeType === "text/html" && payload.body?.data) {
    return stripHtml(decodeBase64Url(payload.body.data));
  }

  if (payload.body?.data) {
    return stripHtml(decodeBase64Url(payload.body.data));
  }

  return "";
}

/**
 * Fetches recent credit-alert emails from the configured Gmail inbox.
 */
export async function fetchRecentBankAlertEmails(maxResults = 25): Promise<GmailAlertMessage[]> {
  const gmail = getGmailClient();
  const userId = process.env.GMAIL_USER || "me";

  // Query recent emails (last 2 days) containing credit/UPI/PNB terms to skip personal mail
  const query = "newer_than:2d (credited OR UPI OR PNB OR UTR OR RRN)";
  const listRes = await gmail.users.messages.list({
    userId,
    q: query,
    maxResults,
  });

  const messageRefs = listRes.data.messages || [];
  if (messageRefs.length === 0) return [];

  const messages = await Promise.all(
    messageRefs
      .filter((m): m is { id: string } => Boolean(m.id))
      .map(async (m) => {
        const msgRes = await gmail.users.messages.get({
          userId,
          id: m.id,
          format: "full",
        });

        const headers = msgRes.data.payload?.headers || [];
        const getHeader = (name: string) =>
          headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value || "";

        const internalMs = msgRes.data.internalDate ? Number(msgRes.data.internalDate) : Date.now();

        return {
          messageId: m.id,
          subject: getHeader("Subject"),
          from: getHeader("From"),
          bodyText: extractBodyText(msgRes.data.payload),
          receivedAt: new Date(Number.isFinite(internalMs) ? internalMs : Date.now()),
        };
      })
  );

  return messages;
}
