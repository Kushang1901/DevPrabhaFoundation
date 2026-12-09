import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { checkRateLimit, sanitizeText, isValidEmail } from "@/lib/security";
import { sendDonationEmails } from "@/lib/donationEmail";

export async function POST(req: Request) {
  try {
    const rate = checkRateLimit(req, "donate", 15, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const amount = Number(body?.amount);
    const name = sanitizeText(body?.name, 120);
    const email = sanitizeText(body?.email, 254).toLowerCase();
    const phone = sanitizeText(body?.phone, 20);
    const paymentMethod = sanitizeText(body?.paymentMethod, 60) || "UPI / Direct Transfer";
    const paymentId = sanitizeText(body?.paymentId, 80);
    const pan = sanitizeText(body?.pan, 20);
    const address = sanitizeText(body?.address, 250);
    const utrNumber = sanitizeText(body?.utrNumber, 80);
    const frequency = sanitizeText(body?.frequency, 30) || "One Time";
    const currency = sanitizeText(body?.currency, 10) || "INR";
    const usdAmount = body?.usdAmount ? Number(body.usdAmount) : undefined;
    const dedicateTo = sanitizeText(body?.dedicateTo, 120);
    const isAnonymous = Boolean(body?.isAnonymous);
    const receiveUpdates = Boolean(body?.receiveUpdates);

    if (!Number.isFinite(amount) || amount < 1 || amount > 10_000_000 || !name || !isValidEmail(email) || !phone) {
      return NextResponse.json(
        { error: "Valid amount, donor name, email, and phone contact are required." },
        { status: 400 }
      );
    }

    const verifiedId = utrNumber || paymentId || `UTR-${Date.now().toString().slice(-8)}`;
    const receiptNo = `DPF-80G-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    console.log("========================================");
    console.log("💖 DIRECT ACCOUNT DONATION RECORDED");
    console.log(`💰 Amount: ₹${amount}`);
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`📞 Phone: ${phone}`);
    console.log(`💳 Method: ${paymentMethod}`);
    console.log(`✨ UTR / Ref ID: ${verifiedId}`);
    console.log(`📋 PAN: ${pan || "Not provided"}`);
    console.log(`🏠 Address: ${address || "Not provided"}`);
    console.log(`🧾 Receipt No: ${receiptNo}`);
    console.log("========================================");

    // 1. Permanently record donation to MongoDB Atlas cloud database
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database connection unavailable. Please check MONGODB_URI configuration." },
        { status: 503 }
      );
    }

    await db.collection("donations").insertOne({
      amount: Number(amount),
      name,
      email,
      phone,
      paymentMethod: paymentMethod || "UPI / Direct Transfer",
      paymentId: verifiedId,
      utrNumber: utrNumber || verifiedId,
      pan: pan || "Not provided",
      address: address || "Not provided",
      frequency,
      currency,
      ...(usdAmount ? { usdAmount } : {}),
      ...(dedicateTo ? { dedicateTo } : {}),
      isAnonymous,
      receiveUpdates,
      receiptNo,
      createdAt: new Date(),
    });
    console.log("✅ Donation recorded in MongoDB Atlas (donations collection)");

    await sendDonationEmails({
      amount,
      name,
      email,
      phone,
      pan: pan || "Not provided",
      paymentMethod,
      verifiedId,
      receiptNo,
      today,
      frequency,
      usdAmount,
      dedicateTo,
      isAnonymous,
    });

    return NextResponse.json({
      success: true,
      message: "Direct account contribution registered successfully.",
      receiptId: receiptNo,
      amount,
      donorName: isAnonymous ? "Anonymous Well-Wisher" : name,
      date: today,
      utrNumber: verifiedId,
      frequency,
      currency,
      dedicateTo: dedicateTo || "",
      isAnonymous,
      taxExemption: "Section 80G(5)(vi) Approved",
    });
  } catch (error: any) {
    console.error("❌ Donation recording error:", error);
    return NextResponse.json(
      { error: "Failed to record donation transaction.", details: error.message },
      { status: 500 }
    );
  }
}
