import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  fetchCloudinaryBytes,
  isCloudinaryUrl,
  parseCloudinaryUrl,
} from "@/lib/cloudinary-download";
import { clientIp, rateLimit } from "@/lib/rate-limit";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  const limited = rateLimit(`doc-download:${clientIp(request)}`, {
    limit: 40,
    windowMs: 60_000,
  });
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many download requests. Please try again shortly." },
      { status: 429 },
    );
  }

  const { id } = await params;

  try {
    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { error: "Downloads require a configured database." },
        { status: 503 },
      );
    }

    const doc = await prisma.document.findFirst({
      where: { id, published: true },
    });

    if (!doc || !doc.fileUrl || doc.fileUrl === "#") {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Local / public files — redirect
    if (doc.fileUrl.startsWith("/")) {
      return NextResponse.redirect(new URL(doc.fileUrl, request.url));
    }

    // External non-Cloudinary URLs — redirect
    if (!isCloudinaryUrl(doc.fileUrl)) {
      return NextResponse.redirect(doc.fileUrl);
    }

    const ref = parseCloudinaryUrl(doc.fileUrl);
    if (!ref) {
      return NextResponse.json(
        { error: "Invalid Cloudinary URL stored for this document." },
        { status: 422 },
      );
    }

    const bytes = await fetchCloudinaryBytes(ref);
    const fileName = doc.fileName || `${doc.title}.pdf`;
    const contentType = doc.fileType || "application/pdf";

    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(bytes.byteLength),
        "Content-Disposition": `inline; filename="${fileName.replace(/"/g, "")}"`,
        "Cache-Control": "private, max-age=300",
      },
    });
  } catch (err) {
    console.error("document download failed", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to download this file from Cloudinary.",
      },
      { status: 502 },
    );
  }
}
