import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getDb } from "@/lib/mongodb";
import { checkRateLimit, sanitizeText, isValidEmail } from "@/lib/security";

export async function POST(req: Request) {
  try {
    const rate = checkRateLimit(req, "volunteer", 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json();
    const name = sanitizeText(body?.name, 120);
    const email = sanitizeText(body?.email, 254).toLowerCase();
    const phone = sanitizeText(body?.phone, 20);
    const address = sanitizeText(body?.address, 250);
    const occupation = sanitizeText(body?.occupation, 120);
    const track = sanitizeText(body?.track, 100) || "Associates (Volunteer)";
    const message = sanitizeText(body?.message, 2000);
    const channel = sanitizeText(body?.channel, 50) || "Web Form";

    if (!name || !isValidEmail(email) || !phone || !address || !occupation) {
      return NextResponse.json(
        { error: "Valid name, email, phone, address, and occupation are required." },
        { status: 400 }
      );
    }

    console.log("========================================");
    console.log("🤝 NEW INCOMING VOLUNTEER REGISTRATION");
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`📞 Phone: ${phone}`);
    console.log(`🏠 Address: ${address}`);
    console.log(`💼 Occupation: ${occupation}`);
    console.log(`💬 Message: ${message || "No comments"}`);
    console.log(`🕒 Timestamp: ${new Date().toISOString()}`);
    console.log("========================================");

    // 1. Record volunteer registration to MongoDB Atlas cloud database
    const db = await getDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database connection unavailable. Please check MONGODB_URI configuration." },
        { status: 503 }
      );
    }

    await db.collection("volunteers").insertOne({
      name,
      email,
      phone,
      address,
      occupation,
      track,
      message: message || "No comments",
      channel: channel || "Web Form",
      createdAt: new Date(),
    });
    console.log("✅ Volunteer registration saved to MongoDB Atlas (volunteers collection)");

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipientEmail = process.env.ADMIN_EMAIL || "info@dpf.org.in";

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort || "587"),
        secure: smtpPort === "465",
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"${name} (Volunteer App)" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `New DPF ${track} Application: ${name}`,
        text: `Application details:\n\nTrack: ${track}\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\nOccupation: ${occupation}\nComments: ${message || "N/A"}`,
        html: `
          <h3>New Join Us Application (${track})</h3>
          <p><strong>Track:</strong> ${track}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Address:</strong> ${address}</p>
          <p><strong>Occupation:</strong> ${occupation}</p>
          <p><strong>Cover Message / Comments:</strong></p>
          <p style="background: #f3f4f6; padding: 10px; border-radius: 4px;">${(message || "None").replace(/\n/g, "<br/>")}</p>
        `,
      });
      console.log("✨ Volunteer application emailed via SMTP.");
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you for registering to volunteer! A coordinator from Dev Prabha Foundation will connect with you via mobile or email soon.",
      simulated: !smtpHost,
    });
  } catch (error: any) {
    console.error("❌ Error sending volunteer registration email:", error);
    return NextResponse.json(
      {
        error:
          "Your application is saved, but email notifications could not be dispatched. Our coordinators will review your data manually.",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
