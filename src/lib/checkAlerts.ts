import { Db, ObjectId } from "mongodb";
import { fetchRecentBankAlertEmails } from "@/lib/gmailAlerts";
import { parseBankCreditAlert } from "@/lib/bankAlertParser";
import { ensureDonationIndexes, getNextInvoiceNumber } from "@/lib/donationStore";

export interface CheckAlertsResult {
  scannedEmails: number;
  parsedAlerts: number;
  matchedCount: number;
  matchedIds: string[];
}

let lastCheckTimestamp = 0;
let inFlightCheck: Promise<CheckAlertsResult> | null = null;

/**
 * Fetches recent bank credit-alert emails from Gmail and atomically matches
 * pending, non-expired donations by exact payableAmount (and optional noteId).
 */
export async function processBankAlerts(db: Db): Promise<CheckAlertsResult> {
  await ensureDonationIndexes(db);
  const donations = db.collection("donations");
  const emails = await fetchRecentBankAlertEmails(25);

  let parsedAlerts = 0;
  let matchedCount = 0;
  const matchedIds: string[] = [];

  for (const email of emails) {
    const alert = parseBankCreditAlert(email.subject, email.bodyText, email.receivedAt);
    if (!alert) continue;
    parsedAlerts++;

    // Idempotency: skip if this UPI reference has already been claimed
    const existingByRef = await donations.findOne(
      { upiRef: alert.upiRef },
      { projection: { _id: 1 } }
    );
    if (existingByRef) continue;

    const now = new Date();
    let candidate = null;

    if (alert.noteId && ObjectId.isValid(alert.noteId)) {
      candidate = await donations.findOne({
        _id: new ObjectId(alert.noteId),
        status: "pending",
        expiresAt: { $gt: now },
        payableAmount: alert.amount,
      });
    }

    if (!candidate) {
      candidate = await donations.findOne(
        {
          status: "pending",
          expiresAt: { $gt: now },
          payableAmount: alert.amount,
        },
        { sort: { createdAt: 1 } }
      );
    }

    if (!candidate) continue;

    const paidAt = new Date();
    const invoiceNumber = await getNextInvoiceNumber(db, paidAt);

    try {
      const updated = await donations.findOneAndUpdate(
        {
          _id: candidate._id,
          status: "pending",
          expiresAt: { $gt: now },
        },
        {
          $set: {
            status: "paid",
            upiRef: alert.upiRef,
            invoiceNumber,
            paidAt,
            bankAlertTimestamp: alert.timestamp,
            gmailMessageId: email.messageId,
          },
        },
        { returnDocument: "after" }
      );

      if (updated) {
        matchedCount++;
        matchedIds.push(candidate._id.toString());
      }
    } catch (err: any) {
      // Unique index on upiRef prevents double-matching under concurrent runs
      if (err?.code === 11000) continue;
      throw err;
    }
  }

  lastCheckTimestamp = Date.now();
  return {
    scannedEmails: emails.length,
    parsedAlerts,
    matchedCount,
    matchedIds,
  };
}

/**
 * Runs processBankAlerts at most once per minIntervalMs (default 5s) across
 * concurrent status polls so invoices appear within seconds of bank email arrival.
 */
export async function processBankAlertsThrottled(
  db: Db,
  minIntervalMs = 5000
): Promise<CheckAlertsResult | null> {
  if (inFlightCheck) {
    return inFlightCheck;
  }
  if (Date.now() - lastCheckTimestamp < minIntervalMs) {
    return null;
  }

  inFlightCheck = processBankAlerts(db).finally(() => {
    inFlightCheck = null;
  });

  return inFlightCheck;
}
