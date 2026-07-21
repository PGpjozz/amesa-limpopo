import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { auth } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MAX_BYTES = 15 * 1024 * 1024;

function cloudinaryConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

function sanitizeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-");
}

async function uploadLocally(file: File, folder: string) {
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.byteLength > MAX_BYTES) {
    throw new Error("File is too large (max 15MB).");
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, "").replace(/\.\./g, "") || "documents";
  const stamp = Date.now();
  const fileName = `${stamp}-${sanitizeFileName(file.name || "document.pdf")}`;
  const relativeDir = path.join("uploads", safeFolder);
  const absoluteDir = path.join(process.cwd(), "public", relativeDir);
  await mkdir(absoluteDir, { recursive: true });
  await writeFile(path.join(absoluteDir, fileName), bytes);

  return {
    url: `/${relativeDir.replace(/\\/g, "/")}/${fileName}`,
    publicId: fileName,
  };
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limited = rateLimit(`upload:${clientIp(request)}:${session.user.email ?? "admin"}`, {
    limit: 20,
    windowMs: 60_000,
  });
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many uploads. Please try again shortly." },
      { status: 429 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "amesa-limpopo");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File is too large (max 15MB)." }, { status: 400 });
    }

    if (cloudinaryConfigured()) {
      const result = await uploadToCloudinary(file, folder);
      return NextResponse.json(result);
    }

    // Local/dev fallback when Cloudinary is not configured.
    // On Vercel this is ephemeral — set Cloudinary env vars for production uploads.
    if (process.env.VERCEL === "1") {
      return NextResponse.json(
        {
          error:
            "Cloudinary is not configured. Add Cloudinary env vars on Vercel, or paste a public file URL in the URL field.",
        },
        { status: 503 },
      );
    }

    const result = await uploadLocally(file, folder);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 },
    );
  }
}
