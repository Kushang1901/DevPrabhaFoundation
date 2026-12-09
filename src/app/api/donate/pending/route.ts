import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { checkRateLimit, sanitizeText, isValidEmail } from "@/lib/security";

export async function POST(req: Request) {
  try {
    const rate = checkRateLimit(req, "donate_pending", 20, 60_000);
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
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    const refCode = `DPF${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 450_000); // 7 min 30 sec

    await db.collection("pending_donations").insertOne({
      refCode,
      amount,
      name,
      email,
      phone,
      pan: pan || "Not provided",
      address: address || "Not provided",
      frequency,
      currency,
      ...(usdAmount ? { usdAmount } : {}),
      ...(dedicateTo ? { dedicateTo } : {}),
      isAnonymous,
      receiveUpdates,
      status: "pending",
      createdAt: now,
      expiresAt,
    });

    return NextResponse.json({ success: true, refCode, expiresAt: expiresAt.toISOString() });
  } catch (error: any) {
    console.error("Pending donation error:", error);
    return NextResponse.json(
      { error: "Failed to initialize payment session." },
      { status: 500 }
    );
  }
}
