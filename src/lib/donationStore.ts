import { Db } from "mongodb";

let indexesEnsured = false;

export async function ensureDonationIndexes(db: Db): Promise<void> {
  if (indexesEnsured) return;

  const donations = db.collection("donations");
  await Promise.all([
    donations.createIndex({ upiRef: 1 }, { unique: true, sparse: true }),
    donations.createIndex({ invoiceNumber: 1 }, { unique: true, sparse: true }),
    donations.createIndex({ status: 1, expiresAt: 1, payableAmount: 1 }),
  ]);

  indexesEnsured = true;
}

/**
 * Allocates a unique payable amount among active (pending, non-expired) donations.
 * If another pending donation has the same amount, adds paise: 500.01, 500.02, ...
 */
export async function allocateUniquePayableAmount(db: Db, baseAmount: number): Promise<number> {
  const normalizedBase = Number(baseAmount.toFixed(2));
  const now = new Date();

  const activePending = await db
    .collection("donations")
    .find(
      {
        status: "pending",
        expiresAt: { $gt: now },
        payableAmount: {
          $gte: normalizedBase,
          $lt: Number((normalizedBase + 1).toFixed(2)),
        },
      },
      { projection: { payableAmount: 1 } }
    )
    .toArray();

  const usedAmounts = new Set(
    activePending.map((doc) => Number(Number(doc.payableAmount).toFixed(2)))
  );

  for (let paise = 0; paise <= 99; paise++) {
    const candidate = Number((normalizedBase + paise / 100).toFixed(2));
    if (!usedAmounts.has(candidate)) {
      return candidate;
    }
  }

  throw new Error("Too many concurrent pending donations for the same amount. Please try again shortly.");
}

/**
 * Generates sequential financial-year invoice numbers atomically: DPF/2026-27/0001
 */
export async function getNextInvoiceNumber(db: Db, date: Date = new Date()): Promise<string> {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed; April is 3
  const fyStart = month >= 3 ? year : year - 1;
  const fyLabel = `${fyStart}-${String(fyStart + 1).slice(-2)}`;

  const counterDoc = await db.collection<{ _id: string; seq: number }>("counters").findOneAndUpdate(
    { _id: `invoice_${fyLabel}` },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: "after" }
  );

  const seq = counterDoc?.seq ?? 1;
  return `DPF/${fyLabel}/${String(seq).padStart(4, "0")}`;
}
