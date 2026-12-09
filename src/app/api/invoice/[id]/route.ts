import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { renderInvoicePdfBuffer } from "@/lib/invoicePdf";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid donation ID." }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    const doc = await db.collection("donations").findOne({ _id: new ObjectId(id) });
    const isPaid = Boolean(
      doc &&
        (doc.status === "paid" ||
          doc.status === "verified" ||
          doc.paid === true ||
          doc.payment === true)
    );
    if (!doc || !isPaid) {
      return NextResponse.json(
        { error: "Invoice is only available for verified paid donations." },
        { status: 404 }
      );
    }

    const invoiceNumber = doc.invoiceNumber || `DPF-${id.slice(-6).toUpperCase()}`;
    const pdfBuffer = await renderInvoicePdfBuffer({
      id,
      invoiceNumber,
      amount: Number(doc.amount),
      payableAmount: Number(doc.payableAmount ?? doc.amount),
      currency: doc.currency || "INR",
      usdAmount: doc.usdAmount,
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      pan: doc.pan,
      address: doc.address,
      frequency: doc.frequency || "One Time",
      dedicateTo: doc.dedicateTo,
      isAnonymous: Boolean(doc.isAnonymous),
      upiRef: doc.upiRef || "N/A",
      paidAt: doc.paidAt ? new Date(doc.paidAt) : new Date(),
    });

    const safeFileName = invoiceNumber.replace(/[^A-Za-z0-9_-]/g, "_");

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="DevPrabha_Invoice_${safeFileName}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error: any) {
    console.error("Invoice PDF error:", error);
    return NextResponse.json(
      { error: "Failed to generate invoice PDF.", details: error?.message },
      { status: 500 }
    );
  }
}
