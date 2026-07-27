import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const olympiadSchema = z.object({
  schoolName: z.string().min(2),
  circuit: z.string().optional(),
  district: z.string().optional(),
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  contactPhone: z.string().optional(),
  level1Count: z.coerce.number().int().min(0).default(0),
  level2Count: z.coerce.number().int().min(0).default(0),
  level3Count: z.coerce.number().int().min(0).default(0),
  learnerCount: z.coerce.number().int().min(0).optional(),
  totalAmount: z.coerce.number().min(0).optional(),
  phase: z.string().optional(),
  notes: z.string().optional(),
});

const membershipSchema = z.object({
  membershipNumber: z.string().optional(),
  region: z.string().min(1),
  branch: z.string().optional(),
  membershipType: z.string().optional(),
  fieldOfInterest: z.string().optional(),
  surname: z.string().optional(),
  firstName: z.string().optional(),
  title: z.string().optional(),
  fullName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  fax: z.string().optional(),
  postalAddress: z.string().optional(),
  postalCode: z.string().optional(),
  school: z.string().optional(),
  institutionName: z.string().optional(),
  role: z.string().optional(),
  studentInstitution: z.string().optional(),
  institutionalDesignation: z.string().optional(),
  institutionalName: z.string().optional(),
  institutionalPostalAddress: z.string().optional(),
  institutionalPostalCode: z.string().optional(),
  institutionalPhone: z.string().optional(),
  institutionalFax: z.string().optional(),
  institutionalEmail: z.string().optional(),
  paymentMethod: z.string().optional(),
  paymentAmount: z.coerce.number().min(0).optional(),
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

function resolveFullName(data: z.infer<typeof membershipSchema>) {
  if (data.fullName?.trim()) return data.fullName.trim();
  const parts = [data.firstName, data.surname].filter(Boolean);
  if (parts.length > 0) return parts.join(" ").trim();
  if (data.institutionalName?.trim()) return data.institutionalName.trim();
  return "Unknown";
}

function resolveEmail(data: z.infer<typeof membershipSchema>) {
  if (data.email?.trim()) return data.email.trim();
  return data.institutionalEmail?.trim() || "";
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
      const { level1Count, level2Count, level3Count, contactEmail, ...rest } = parsed.data;
      const totalLearners = level1Count + level2Count + level3Count;
      if (totalLearners < 1) {
        return NextResponse.json({ error: "Please enter at least one learner." }, { status: 400 });
      }
      await prisma.olympiadRegistration.create({
        data: {
          ...rest,
          level1Count,
          level2Count,
          level3Count,
          learnerCount: totalLearners,
          contactEmail: contactEmail || null,
        },
      });
      return NextResponse.json({ ok: true });
    }

    if (type === "membership") {
      const parsed = membershipSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
      }
      const email = resolveEmail(parsed.data);
      if (!email) {
        return NextResponse.json({ error: "Email is required." }, { status: 400 });
      }
      await prisma.membershipInquiry.create({
        data: {
          ...parsed.data,
          fullName: resolveFullName(parsed.data),
          email,
        },
      });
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
