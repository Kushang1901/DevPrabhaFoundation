import nodemailer from "nodemailer";

export interface DonationEmailPayload {
  amount: number;
  name: string;
  email: string;
  phone: string;
  pan: string;
  paymentMethod: string;
  verifiedId: string;
  receiptNo: string;
  today: string;
  frequency: string;
  usdAmount?: number;
  dedicateTo?: string;
  isAnonymous?: boolean;
}

export async function sendDonationEmails(data: DonationEmailPayload) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipientEmail = process.env.ADMIN_EMAIL || "info@dpf.org.in";

  if (!smtpHost || !smtpUser || !smtpPass) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: parseInt(smtpPort || "587"),
    secure: smtpPort === "465",
    auth: { user: smtpUser, pass: smtpPass },
  });

  const displayDonorName = data.isAnonymous ? "Anonymous Well-Wisher" : data.name;

  await transporter.sendMail({
    from: `"Dev Prabha Foundation" <${smtpUser}>`,
    to: data.email,
    subject: `[80G Tax Receipt] Dev Prabha Foundation Donation Confirmation - ₹${data.amount.toLocaleString("en-IN")}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: auto; padding: 28px; border: 1px solid #e7e5e4; border-radius: 16px; background: #ffffff; color: #1c1917;">
        <div style="text-align: center; margin-bottom: 22px; border-bottom: 2px solid #1b4332; padding-bottom: 16px;">
          <h2 style="color: #1b4332; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;">DEV PRABHA FOUNDATION</h2>
          <p style="color: #57534e; font-size: 12px; margin: 5px 0 0 0;">Registered Public Charitable Trust • Reg. No: 2034/2017 • NITI Aayog Darpan: BR/2018/0207803</p>
          <p style="color: #b45309; font-size: 11px; font-weight: bold; margin: 3px 0 0 0;">Section 80G(5)(vi) Approved: CIT(E)/Pat/80G/11(31)/18-19/2861-65</p>
        </div>

        <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 10px; padding: 12px 16px; margin-bottom: 18px; text-align: center;">
          <strong style="color: #065f46; font-size: 14px;">✓ Donation Successful — Official Section 80G E-Receipt</strong>
        </div>

        <p style="font-size: 14px; color: #1c1917;">Dear <strong>${displayDonorName}</strong>,</p>
        <p style="font-size: 13px; color: #44403c; line-height: 1.6;">
          Thank you deeply for your kind <strong>${data.frequency}</strong> contribution of <strong>₹${data.amount.toLocaleString("en-IN")}</strong>${data.usdAmount ? ` ($${data.usdAmount.toLocaleString("en-US")} USD)` : ""} to Dev Prabha Foundation. Your generous gift directly empowers our free healthcare camps, the upcoming 200-bed multispecialty hospital in Sugauli, and girl-child education initiatives.
        </p>

        <div style="background: #faf8f5; border: 1px dashed #d6d3d1; border-radius: 10px; padding: 16px; margin: 20px 0;">
          <table style="width: 100%; font-size: 12px; color: #1c1917; border-collapse: collapse;">
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Receipt Number:</strong></td><td style="text-align: right; font-family: monospace; font-weight: bold;">${data.receiptNo}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Date:</strong></td><td style="text-align: right;">${data.today}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Donor Name:</strong></td><td style="text-align: right;">${displayDonorName}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Donor PAN:</strong></td><td style="text-align: right;">${data.pan || "N/A"}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Frequency:</strong></td><td style="text-align: right;">${data.frequency}</td></tr>
            ${data.dedicateTo ? `<tr><td style="padding: 5px 0; color: #57534e;"><strong>Dedicated In Honour/Memory Of:</strong></td><td style="text-align: right;">${data.dedicateTo}</td></tr>` : ""}
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Contribution Amount:</strong></td><td style="text-align: right; font-size: 14px; font-weight: bold; color: #1b4332;">₹${data.amount.toLocaleString("en-IN")}${data.usdAmount ? ` ($${data.usdAmount.toLocaleString("en-US")} USD)` : ""}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Payment Method:</strong></td><td style="text-align: right;">${data.paymentMethod.toUpperCase()} (Direct Account)</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>UTR / Reference ID:</strong></td><td style="text-align: right; font-family: monospace;">${data.verifiedId}</td></tr>
            <tr><td style="padding: 5px 0; color: #57534e;"><strong>Tax Exemption:</strong></td><td style="text-align: right; color: #065f46; font-weight: bold;">50% Tax Relief under Section 80G of IT Act, 1961</td></tr>
          </table>
        </div>

        <p style="font-size: 11px; color: #78716c; line-height: 1.5;">
          This is a computer-generated formal e-receipt eligible for income tax deduction under Section 80G. Formal Form 10BE certificate will reflect against your PAN in the official IT portal.
        </p>

        <div style="margin-top: 24px; border-top: 1px solid #e7e5e4; padding-top: 14px; text-align: center; font-size: 11px; color: #78716c;">
          Dev Prabha Foundation • Bangra, Sugauli, East Champaran, Bihar - 845456 • info@dpf.org.in • +91 9480259311
        </div>
      </div>
    `,
  });

  await transporter.sendMail({
    from: `"DPF Donation Bot" <${smtpUser}>`,
    to: recipientEmail,
    subject: `🔔 [NEW DONATION] ₹${data.amount} received from ${data.name} (UTR: ${data.verifiedId})`,
    text: `New donation recorded:\nName: ${data.name}\nAmount: ₹${data.amount}\nEmail: ${data.email}\nPhone: ${data.phone}\nUTR: ${data.verifiedId}\nPAN: ${data.pan || "N/A"}\nReceipt: ${data.receiptNo}`,
  });

  return true;
}
