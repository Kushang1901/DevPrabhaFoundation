export interface ParsedBankAlert {
  amount: number;
  upiRef: string;
  timestamp: Date;
  noteId?: string;
}

/**
 * Parses Punjab National Bank (PNB) and standard Indian bank UPI credit-alert emails.
 * Kept in a separate file because each bank formats alert emails differently.
 */
export function parseBankCreditAlert(
  subject: string,
  bodyText: string,
  fallbackDate: Date = new Date()
): ParsedBankAlert | null {
  const combined = `${subject}\n${bodyText}`.replace(/\s+/g, " ").trim();
  if (!combined) return null;

  // Reject debit alerts so outgoing transfers never match incoming donations
  const isDebit = /\b(debited|withdrawn|spent|paid\s+to|debit\s+alert)\b/i.test(combined);
  const isCredit = /\b(credited|credit\s+alert|received|deposited|cr\b)/i.test(combined);
  if (!isCredit || (isDebit && !/\bcredited\b/i.test(combined))) {
    return null;
  }

  // Extract amount preserving exact paise (e.g., "INR 500.01", "Rs.1,200.50", "₹500.02")
  const amountPatterns = [
    /(?:credited\s+(?:with|by)|received|amount\s*[:\-]?)\s*(?:rs\.?|inr|₹)?\s*([0-9,]+(?:\.\d{1,2})?)/i,
    /(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.\d{1,2})?)/i,
    /([0-9,]+(?:\.\d{1,2})?)\s*(?:rs\.?|inr)\b/i,
  ];

  let amount: number | null = null;
  for (const pattern of amountPatterns) {
    const match = combined.match(pattern);
    if (match?.[1]) {
      const parsed = Number(match[1].replace(/,/g, ""));
      if (Number.isFinite(parsed) && parsed > 0) {
        amount = Number(parsed.toFixed(2));
        break;
      }
    }
  }
  if (amount === null) return null;

  // Extract UPI reference / UTR / RRN (typically 12 digits in PNB/NPCI UPI alerts)
  const upiRefPatterns = [
    /(?:upi\s*(?:ref(?:\s*no\.?)?|rrn|id)|utr(?:\s*no\.?)?|ref(?:\s*no\.?)?|txn\s*(?:id|ref)|upi\/cr\/)\s*[:#/\-]?\s*([A-Z0-9]{10,24})/i,
    /\b(\d{12})\b/,
  ];

  let upiRef = "";
  for (const pattern of upiRefPatterns) {
    const match = combined.match(pattern);
    if (match?.[1]) {
      upiRef = match[1].trim().toUpperCase();
      break;
    }
  }
  if (!upiRef) return null;

  // Optional DPF-<id> note if forwarded by bank
  const noteMatch = combined.match(/\bDPF-([a-f0-9]{24}|[A-Z0-9_-]{6,32})\b/i);
  const noteId = noteMatch?.[1] ? noteMatch[1] : undefined;

  // Try parsing date/time from email body; fall back to Gmail received timestamp
  let timestamp = fallbackDate;
  const dateMatch = combined.match(
    /(\d{1,2}[-\/][A-Za-z]{3}[-\/]\d{2,4}|\d{1,2}[-\/]\d{1,2}[-\/]\d{2,4})(?:\s*(?:at|,)?\s*(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?))?/i
  );
  if (dateMatch?.[0]) {
    const parsedDate = new Date(dateMatch[0].replace(/-/g, " "));
    if (!Number.isNaN(parsedDate.getTime())) {
      timestamp = parsedDate;
    }
  }

  return {
    amount,
    upiRef,
    timestamp,
    noteId,
  };
}
