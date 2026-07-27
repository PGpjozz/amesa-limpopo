import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  buildMembershipCsv,
  normalizeRegistrationStatus,
} from "@/lib/registrations-export";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get("status");

  const items = await prisma.membershipInquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const filtered =
    statusFilter && statusFilter !== "ALL"
      ? items.filter((item) => normalizeRegistrationStatus(item.status) === statusFilter)
      : items;

  const csv = buildMembershipCsv(filtered);
  const stamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="membership-applications-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
