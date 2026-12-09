import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { sanitizeText } from "@/lib/security";
import { processBankAlertsThrottled } from "@/lib/checkAlerts";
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

    const isAlreadyPaid = (d: typeof doc) =>
      Boolean(
        d &&
          (d.status === "paid" ||
            d.status === "verified" ||
            d.paid === true ||
            d.payment === true)
      );

    // If still pending and not expired, run a throttled (5s) server-side alert check
    // so the donor sees their invoice within seconds of the bank email arriving.
    if (
      !isAlreadyPaid(doc) &&
      (!doc.expiresAt || new Date(doc.expiresAt).getTime() >= Date.now())
    ) {
      try {
        await processBankAlertsThrottled(db, 5000);
        const refreshed = await donations.findOne({ _id: new ObjectId(id) });
        if (refreshed) doc = refreshed;
      } catch (err) {
        console.warn("Background throttled alert check warning:", err);
      }
    }

    if (isAlreadyPaid(doc)) {
      let paidDate = doc.paidAt ? new Date(doc.paidAt) : new Date();
      let invoiceNumber = doc.invoiceNumber;

      // If marked paid in MongoDB by an external sync without an invoiceNumber yet, generate one atomically
      if (!invoiceNumber || doc.status !== "paid") {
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
