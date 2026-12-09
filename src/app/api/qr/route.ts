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

    const qrServiceUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=0b2545&backgroundColor=ffffff&data=${encodeURIComponent(
      upiUri
    )}`;

    // Proxy QR image server-side so the raw UPI ID is never exposed in browser network redirects
    const qrRes = await fetch(qrServiceUrl, { cache: "no-store" });
    if (!qrRes.ok) {
      return NextResponse.json(
        { error: "Failed to generate QR image" },
        { status: 502 }
      );
    }
    const imageBuffer = await qrRes.arrayBuffer();
    return new NextResponse(imageBuffer, {
      status: 200,
      headers: {
        "Content-Type": qrRes.headers.get("content-type") || "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "QR generation error", details: error.message },
      { status: 500 }
    );
  }
}
