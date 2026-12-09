import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { sanitizeText } from "@/lib/security";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const refCode = sanitizeText(searchParams.get("ref"), 30);

    if (!refCode) {
      return NextResponse.json({ error: "Missing ref parameter." }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    const doc = await db.collection("pending_donations").findOne({ refCode });
    if (!doc) {
      return NextResponse.json({ status: "not_found" }, { status: 404 });
    }

    if (doc.status === "verified") {
      return NextResponse.json({
        status: "verified",
        receipt: {
          receiptId: doc.receiptNo,
          date: doc.verifiedDate,
          amount: doc.amount,
          currency: doc.currency || "INR",
          usdAmount: doc.usdAmount,
          frequency: doc.frequency || "One Time",
          dedicateTo: doc.dedicateTo || "",
          isAnonymous: Boolean(doc.isAnonymous),
          donorName: doc.isAnonymous ? "Anonymous Well-Wisher" : doc.name,
          utrNumber: doc.utrNumber,
        },
      });
    }

    if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
      return NextResponse.json({ status: "expired" });
    }

    return NextResponse.json({ status: "pending" });
  } catch (error: any) {
    console.error("Donation status error:", error);
    return NextResponse.json({ error: "Failed to check status." }, { status: 500 });
  }
}
