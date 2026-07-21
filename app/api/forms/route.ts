import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const olympiadSchema = z.object({
  schoolName: z.string().min(2),
  district: z.string().optional(),
  contactName: z.string().min(2),
  contactEmail: z.string().email(),
  contactPhone: z.string().optional(),
  learnerCount: z.coerce.number().int().positive().optional(),
  phase: z.string().optional(),
  notes: z.string().optional(),
});

const membershipSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  school: z.string().optional(),
  role: z.string().optional(),
  membershipType: z.string().optional(),
  message: z.string().optional(),
});

const newsletterSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
});

async function requireDb() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Submissions are temporarily unavailable. Please email info@amesalimpopo.org.za." },
      { status: 503 },
    );
  }
  return null;
}

export async function POST(request: Request) {
  try {
    const limited = rateLimit(`forms:${clientIp(request)}`, { limit: 8, windowMs: 60_000 });
    if (!limited.ok) {
      return NextResponse.json(
        { error: "Too many requests. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSec ?? 60) } },
      );
    }

    const dbError = await requireDb();
    if (dbError) return dbError;

    const body = await request.json();
    const type = body?.type as string;

    if (type === "olympiad") {
      const parsed = olympiadSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
      }
      await prisma.olympiadRegistration.create({ data: parsed.data });
      return NextResponse.json({ ok: true });
    }

    if (type === "membership") {
      const parsed = membershipSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
      }
      await prisma.membershipInquiry.create({ data: parsed.data });
      return NextResponse.json({ ok: true });
    }

    if (type === "newsletter") {
      const parsed = newsletterSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
      }
      await prisma.newsletterSubscriber.upsert({
        where: { email: parsed.data.email.toLowerCase() },
        update: { name: parsed.data.name },
        create: {
          email: parsed.data.email.toLowerCase(),
          name: parsed.data.name,
        },
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown form type" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
