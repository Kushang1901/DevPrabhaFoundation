import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { sanitizeText } from "@/lib/security";
import { sendDonationEmails } from "@/lib/donationEmail";

function parseAlertText(rawText: string) {
  const refMatch = rawText.match(/\b(DPF\d{6})\b/i);
  // Matches "Rs. 500.00", "INR 1,100", "₹1", or "1.00 INR"
  const amtMatch =
    rawText.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.\d{1,2})?)/i) ||
    rawText.match(/([0-9,]+(?:\.\d{1,2})?)\s*(?:rs\.?|inr)/i);
  // Matches 12-digit UPI UTR / RRN reference numbers
  const utrMatch = rawText.match(/\b(\d{12})\b/);

  return {
    refCode: refMatch ? refMatch[1].toUpperCase() : "",
    amount: amtMatch ? Math.round(parseFloat(amtMatch[1].replace(/,/g, ""))) : 0,
    utrNumber: utrMatch ? utrMatch[1] : "",
  };
}

export async function POST(req: Request) {
  try {
    const expectedSecret = process.env.AUTO_VERIFY_SECRET;
    if (!expectedSecret) {
      return NextResponse.json(
        { error: "AUTO_VERIFY_SECRET is not configured on the server." },
        { status: 503 }
      );
    }

    const headerSecret =
      req.headers.get("x-webhook-secret") ||
      req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
      "";

    if (headerSecret !== expectedSecret) {
      return NextResponse.json({ error: "Unauthorized webhook request." }, { status: 401 });
    }

    const body = await req.json();
    const rawText = sanitizeText(body?.text || body?.message || body?.sms || "", 20000).replace(/\s+/g, " ");
    const parsed = rawText ? parseAlertText(rawText) : { refCode: "", amount: 0, utrNumber: "" };

    const refCode = sanitizeText(body?.refCode, 30).toUpperCase() || parsed.refCode;
    const amount = Number(body?.amount) || parsed.amount;
    const utrNumber = sanitizeText(body?.utrNumber || body?.utr, 80) || parsed.utrNumber || `AUTO-${Date.now().toString().slice(-8)}`;

    if (!refCode && (!Number.isFinite(amount) || amount < 1)) {
      return NextResponse.json(
        { error: "Could not determine refCode or valid amount from payload." },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    const graceCutoff = new Date(Date.now() - 120_000);
    const query: Record<string, any> = refCode
      ? { refCode, status: "pending" }
      : { amount, status: "pending", expiresAt: { $gt: graceCutoff } };

    const matched = await db.collection("pending_donations").findOne(query, {
      sort: { createdAt: -1 },
    });

    if (!matched) {
      return NextResponse.json(
        { success: false, matched: false, message: "No matching pending donation found." },
        { status: 404 }
      );
    }

    const receiptNo = `DPF-80G-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const updateResult = await db.collection("pending_donations").updateOne(
      { _id: matched._id, status: "pending" },
      {
        $set: {
          status: "verified",
          utrNumber,
          receiptNo,
          verifiedDate: today,
          verifiedAt: new Date(),
        },
      }
    );

    if (updateResult.modifiedCount === 0) {
      return NextResponse.json(
        { success: true, alreadyVerified: true, refCode: matched.refCode },
        { status: 200 }
      );
    }

    await db.collection("donations").insertOne({
      amount: Number(matched.amount),
      name: matched.name,
      email: matched.email,
      phone: matched.phone,
      paymentMethod: "UPI / Auto-Verified",
      paymentId: utrNumber,
      utrNumber,
      pan: matched.pan || "Not provided",
      address: matched.address || "Not provided",
      frequency: matched.frequency || "One Time",
      currency: matched.currency || "INR",
      ...(matched.usdAmount ? { usdAmount: matched.usdAmount } : {}),
      ...(matched.dedicateTo ? { dedicateTo: matched.dedicateTo } : {}),
      isAnonymous: Boolean(matched.isAnonymous),
      receiveUpdates: Boolean(matched.receiveUpdates),
      refCode: matched.refCode,
      receiptNo,
      createdAt: new Date(),
    });

    await sendDonationEmails({
      amount: Number(matched.amount),
      name: matched.name,
      email: matched.email,
      phone: matched.phone,
      pan: matched.pan || "Not provided",
      paymentMethod: "UPI / Auto-Verified",
      verifiedId: utrNumber,
      receiptNo,
      today,
      frequency: matched.frequency || "One Time",
      usdAmount: matched.usdAmount,
      dedicateTo: matched.dedicateTo,
      isAnonymous: Boolean(matched.isAnonymous),
    });

    return NextResponse.json({
      success: true,
      matched: true,
      refCode: matched.refCode,
      receiptId: receiptNo,
      utrNumber,
    });
  } catch (error: any) {
    console.error("Auto-verify webhook error:", error);
    return NextResponse.json(
      { error: "Failed to process auto-verify webhook.", details: error.message },
      { status: 500 }
    );
  }
}
