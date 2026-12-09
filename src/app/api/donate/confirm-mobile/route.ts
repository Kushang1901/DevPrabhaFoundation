import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { checkRateLimit, sanitizeText } from "@/lib/security";
import { ensureDonationIndexes, getNextInvoiceNumber } from "@/lib/donationStore";

function normalizePhoneLast10(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export async function POST(req: Request) {
  try {
    const rate = checkRateLimit(req, "confirm_mobile", 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const id = sanitizeText(body?.id, 40);
    const phoneInput = sanitizeText(body?.phone, 20);
    const normalizedInput = normalizePhoneLast10(phoneInput);

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid donation session ID." }, { status: 400 });
    }

    if (normalizedInput.length !== 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    await ensureDonationIndexes(db);
    const donations = db.collection("donations");
    const doc = await donations.findOne({ _id: new ObjectId(id) });

    if (!doc) {
      return NextResponse.json({ error: "Donation session not found." }, { status: 404 });
    }

    const registeredPhone = normalizePhoneLast10(String(doc.phone || ""));
    if (registeredPhone !== normalizedInput) {
      return NextResponse.json(
        { error: "Mobile number does not match the number entered in donor details." },
        { status: 400 }
      );
    }

    // If already paid (e.g. via bank alert or repeat click), return existing invoice idempotently
    if (doc.status === "paid") {
      const paidDate = doc.paidAt ? new Date(doc.paidAt) : new Date();
      return NextResponse.json({
        success: true,
        status: "paid",
        invoice: {
          id,
          invoiceNumber: doc.invoiceNumber,
          date: paidDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          amount: doc.amount,
          payableAmount: doc.payableAmount ?? doc.amount,
          currency: doc.currency || "INR",
          usdAmount: doc.usdAmount,
          frequency: doc.frequency || "One Time",
          dedicateTo: doc.dedicateTo || "",
          isAnonymous: Boolean(doc.isAnonymous),
          donorName: doc.isAnonymous ? "Anonymous Well-Wisher" : doc.name,
          upiRef: doc.upiRef,
          downloadUrl: `/api/invoice/${encodeURIComponent(id)}`,
        },
      });
    }

    if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
      return NextResponse.json(
        { error: "This QR session has expired. Please generate a new QR code." },
        { status: 410 }
      );
    }

    const paidAt = new Date();
    const invoiceNumber = await getNextInvoiceNumber(db, paidAt);
    const selfRef = `DPF-${id.slice(-8).toUpperCase()}`;

    const updated = await donations.findOneAndUpdate(
      { _id: doc._id, status: "pending" },
      {
        $set: {
          status: "paid",
          paid: true,
          upiRef: selfRef,
          invoiceNumber,
          paidAt,
          verificationMethod: "mobile_confirmation",
        },
      },
      { returnDocument: "after" }
    );

    const finalDoc = updated || (await donations.findOne({ _id: doc._id }));
    const finalPaidAt = finalDoc?.paidAt ? new Date(finalDoc.paidAt) : paidAt;

    return NextResponse.json({
      success: true,
      status: "paid",
      invoice: {
        id,
        invoiceNumber: finalDoc?.invoiceNumber || invoiceNumber,
        date: finalPaidAt.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        amount: finalDoc?.amount ?? doc.amount,
        payableAmount: finalDoc?.payableAmount ?? doc.payableAmount ?? doc.amount,
        currency: finalDoc?.currency || doc.currency || "INR",
        usdAmount: finalDoc?.usdAmount ?? doc.usdAmount,
        frequency: finalDoc?.frequency || doc.frequency || "One Time",
        dedicateTo: finalDoc?.dedicateTo || doc.dedicateTo || "",
        isAnonymous: Boolean(finalDoc?.isAnonymous ?? doc.isAnonymous),
        donorName: (finalDoc?.isAnonymous ?? doc.isAnonymous)
          ? "Anonymous Well-Wisher"
          : finalDoc?.name || doc.name,
        upiRef: finalDoc?.upiRef || selfRef,
        downloadUrl: `/api/invoice/${encodeURIComponent(id)}`,
      },
    });
  } catch (error: any) {
    console.error("Confirm mobile error:", error);
    return NextResponse.json(
      { error: "Failed to verify mobile number and generate invoice." },
      { status: 500 }
    );
  }
}
