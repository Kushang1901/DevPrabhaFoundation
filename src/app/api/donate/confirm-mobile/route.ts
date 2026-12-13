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

    if (id && !ObjectId.isValid(id)) {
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
    let doc = id
      ? await donations.findOne({ _id: new ObjectId(id) })
      : await donations
          .find({
            phone: { $regex: `${normalizedInput}$` },
            $or: [
              { status: "paid" },
              { status: "verified" },
              { paid: true },
              { payment: true },
            ],
          })
          .sort({ paidAt: -1, createdAt: -1 })
          .limit(1)
          .next();

    if (!doc && !id) {
      const pendingDoc = await donations
        .find({ phone: { $regex: `${normalizedInput}$` } })
        .sort({ createdAt: -1 })
        .limit(1)
        .next();

      if (pendingDoc) {
        return NextResponse.json(
          {
            error:
              "Payment has not been completed or verified yet for this mobile number. Please complete your UPI payment first.",
          },
          { status: 402 }
        );
      }
    }

    if (!doc) {
      return NextResponse.json(
        {
          error: id
            ? "Donation session not found."
            : "No completed payment found for this mobile number. Please complete your donor details and payment first.",
        },
        { status: 404 }
      );
    }

    const resolvedId = doc._id.toString();
    const registeredPhone = normalizePhoneLast10(String(doc.phone || ""));
    if (registeredPhone !== normalizedInput) {
      return NextResponse.json(
        { error: "Mobile number does not match the number entered in donor details." },
        { status: 400 }
      );
    }

    const isPaid = Boolean(
      doc.status === "paid" ||
        doc.status === "verified" ||
        doc.paid === true ||
        doc.payment === true
    );

    if (!isPaid) {
      return NextResponse.json(
        {
          error:
            "Payment has not been completed or verified yet for this mobile number. Please complete your UPI payment first.",
        },
        { status: 402 }
      );
    }

    const paidDate = doc.paidAt ? new Date(doc.paidAt) : new Date();
    let invoiceNumber = doc.invoiceNumber;

    if (!invoiceNumber || doc.status !== "paid" || doc.paid !== true) {
      const nextInv = invoiceNumber || (await getNextInvoiceNumber(db, paidDate));
      const updated = await donations.findOneAndUpdate(
        { _id: doc._id },
        {
          $set: {
            status: "paid",
            paid: true,
            paidAt: doc.paidAt || paidDate,
            invoiceNumber: nextInv,
          },
        },
        { returnDocument: "after" }
      );
      if (updated) {
        doc = updated;
        invoiceNumber = updated.invoiceNumber || nextInv;
      } else {
        invoiceNumber = nextInv;
      }
    }

    return NextResponse.json({
      success: true,
      status: "paid",
      invoice: {
        id: resolvedId,
        invoiceNumber,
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
        email: doc.email || "",
        phone: doc.phone || "",
        pan: doc.pan || "N/A",
        address: doc.address || "N/A",
        upiRef: doc.upiRef || `DPF-${resolvedId.slice(-8).toUpperCase()}`,
        downloadUrl: `/api/invoice/${encodeURIComponent(resolvedId)}`,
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
