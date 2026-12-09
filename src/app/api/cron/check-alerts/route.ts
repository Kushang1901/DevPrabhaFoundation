import crypto from "crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { processBankAlerts } from "@/lib/checkAlerts";

function isAuthorizedCron(req: Request): boolean {
  const expected = process.env.CRON_SECRET;
  if (!expected) return false;

  const provided =
    req.headers.get("x-cron-secret") ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ||
    "";

  if (!provided || provided.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

async function handleCheckAlerts(req: Request) {
  try {
    if (!process.env.CRON_SECRET) {
      return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
    }

    if (!isAuthorizedCron(req)) {
      return NextResponse.json({ error: "Unauthorized cron request." }, { status: 401 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    const result = await processBankAlerts(db);
    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("Cron check-alerts error:", error);
    return NextResponse.json(
      { error: "Failed to check bank alerts.", details: error?.message },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  return handleCheckAlerts(req);
}

export async function POST(req: Request) {
  return handleCheckAlerts(req);
}
