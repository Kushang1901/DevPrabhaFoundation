import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { sanitizeText } from "@/lib/security";
import { getNextInvoiceNumber } from "@/lib/donationStore";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = sanitizeText(searchParams.get("id"), 40);

    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid or missing donation id." }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    const donations = db.collection("donations");
    let doc = await donations.findOne({ _id: new ObjectId(id) });
    if (!doc) {
      return NextResponse.json({ status: "not_found" }, { status: 404 });
    }

    const isPaid = Boolean(
      doc.status === "paid" ||
        doc.status === "verified" ||
        doc.paid === true ||
        doc.payment === true
    );

    if (isPaid) {
      let paidDate = doc.paidAt ? new Date(doc.paidAt) : new Date();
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
          invoiceNumber = updated.invoiceNumber;
          paidDate = updated.paidAt ? new Date(updated.paidAt) : paidDate;
        } else {
          invoiceNumber = nextInv;
        }
      }

      return NextResponse.json({
        status: "paid",
        invoice: {
          id,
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
          upiRef: doc.upiRef || `DPF-${id.slice(-8).toUpperCase()}`,
          downloadUrl: `/api/invoice/${encodeURIComponent(id)}`,
        },
      });
    }

    if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
      return NextResponse.json({ status: "expired" });
    }

    return NextResponse.json({
      status: "pending",
      payableAmount: doc.payableAmount ?? doc.amount,
      expiresAt: doc.expiresAt,
    });
  } catch (error: any) {
    console.error("Donation status error:", error);
    return NextResponse.json({ error: "Failed to check status." }, { status: 500 });
  }
}
