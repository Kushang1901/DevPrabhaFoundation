import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { checkRateLimit, sanitizeText, isValidEmail } from "@/lib/security";
import { ensureDonationIndexes, allocateUniquePayableAmount } from "@/lib/donationStore";

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export async function POST(req: Request) {
  try {
    const rate = checkRateLimit(req, "donate", 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const rawAmount = Number(body?.amount);
    const amount = Number.isFinite(rawAmount) ? Number(rawAmount.toFixed(2)) : NaN;
    const name = sanitizeText(body?.name, 120);
    const email = sanitizeText(body?.email, 254).toLowerCase();
    const phone = sanitizeText(body?.phone, 20);
    const pan = sanitizeText(body?.pan, 20);
    const address = sanitizeText(body?.address, 250);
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

    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database connection unavailable. Please check MONGODB_URI configuration." },
        { status: 503 }
      );
    }

    await ensureDonationIndexes(db);
    const payableAmount = await allocateUniquePayableAmount(db, amount);

    const now = new Date();
    const expiresAt = new Date(now.getTime() + FIFTEEN_MINUTES_MS);

    const insertResult = await db.collection("donations").insertOne({
      amount,
      payableAmount,
      name,
      email,
      phone,
      pan: pan || "Not Provided",
      address: address || "Not Provided",
      frequency,
      currency,
      ...(usdAmount ? { usdAmount } : {}),
      ...(dedicateTo ? { dedicateTo } : {}),
      isAnonymous,
      receiveUpdates,
      status: "pending",
      paid: false,
      createdAt: now,
      expiresAt,
    });

    const id = insertResult.insertedId.toString();

    return NextResponse.json({
      success: true,
      id,
      amount,
      payableAmount,
      expiresAt: expiresAt.toISOString(),
      qrUrl: `/api/qr?amount=${encodeURIComponent(payableAmount.toFixed(2))}&id=${encodeURIComponent(id)}`,
      upiIntentUrl: `/api/pay?amount=${encodeURIComponent(payableAmount.toFixed(2))}&id=${encodeURIComponent(id)}`,
    });
  } catch (error: any) {
    console.error("Donation initialization error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to initialize donation." },
      { status: 500 }
    );
  }
}
