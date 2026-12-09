import { NextResponse } from "next/server";
import { sanitizeText } from "@/lib/security";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const parsedAmount = Number(searchParams.get("amount") || "500");
    const amount = Number.isFinite(parsedAmount) && parsedAmount >= 1 && parsedAmount <= 10_000_000 ? String(parsedAmount) : "500";
    const donorName = sanitizeText(searchParams.get("name"), 80) || "Well-wisher";
    const refCode = sanitizeText(searchParams.get("ref"), 30);

    const accountName = process.env.DPF_ACCOUNT_NAME || "DEVPRABHA FOUNDATION";
    const upiId = process.env.DPF_UPI_ID || process.env.UPI_ID || "";

    if (!upiId) {
      return NextResponse.json(
        { error: "Official UPI ID is not configured in environment variables." },
        { status: 503 }
      );
    }

    const note = refCode ? `Donation ${refCode} by ${donorName}` : `Donation by ${donorName}`;
    const upiUri = `upi://pay?pa=${encodeURIComponent(
      upiId
    )}&pn=${encodeURIComponent(accountName)}&am=${encodeURIComponent(
      amount
    )}&cu=INR&tn=${encodeURIComponent(note)}`;

    return NextResponse.redirect(upiUri, { status: 302 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Payment redirect error", details: error.message },
      { status: 500 }
    );
  }
}
