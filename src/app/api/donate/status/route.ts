import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { sanitizeText } from "@/lib/security";
import { processBankAlertsThrottled } from "@/lib/checkAlerts";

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

    // If still pending and not expired, run a throttled (5s) server-side alert check
    // so the donor sees their invoice within seconds of the bank email arriving.
    if (
      doc.status === "pending" &&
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

    if (doc.status === "paid") {
      const paidDate = doc.paidAt ? new Date(doc.paidAt) : new Date();
      return NextResponse.json({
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
