import "dotenv/config";
import JSZip from "jszip";
import { PrismaClient } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";

const prisma = new PrismaClient();

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

function parseImageUploadPublicId(url: string) {
  const match = url.match(
    /res\.cloudinary\.com\/[^/]+\/image\/upload\/(?:v\d+\/)?(.+)$/i,
  );
  if (!match) return null;
  return decodeURIComponent(match[1]).replace(/\.[a-z0-9]+$/i, "");
}

async function cloudinaryUnixTimestamp() {
  try {
    const res = await fetch("https://api.cloudinary.com/", { method: "HEAD" });
    const date = res.headers.get("date");
    if (date) {
      const ms = Date.parse(date);
      if (!Number.isNaN(ms)) return Math.floor(ms / 1000);
    }
  } catch {
    // fall through
  }
  return Math.floor(Date.now() / 1000);
}

async function downloadPdfBytes(publicId: string) {
  const timestamp = await cloudinaryUnixTimestamp();
  const zipUrl = cloudinary.utils.download_zip_url({
    public_ids: [publicId],
    resource_type: "image",
    flatten_folders: true,
    timestamp,
  });
  const res = await fetch(zipUrl);
  if (!res.ok) throw new Error(`zip download ${res.status}: ${(await res.text()).slice(0, 180)}`);
  const zip = await JSZip.loadAsync(await res.arrayBuffer());
  const pdfEntry = Object.values(zip.files).find(
    (f) => !f.dir && /\.pdf$/i.test(f.name),
  );
  const first = pdfEntry || Object.values(zip.files).find((f) => !f.dir);
  if (!first) throw new Error("zip contained no files");
  return Buffer.from(await first.async("uint8array"));
}

async function migratePublicId(publicId: string, fileName?: string) {
  const buffer = await downloadPdfBytes(publicId);
  const dataUri = `data:application/pdf;base64,${buffer.toString("base64")}`;
  const uploaded = await cloudinary.uploader.upload(dataUri, {
    folder: "question-papers",
    resource_type: "raw",
    use_filename: true,
    unique_filename: true,
    filename_override: fileName || `${publicId.split("/").pop()}.pdf`,
  });
  const check = await fetch(uploaded.secure_url, { method: "HEAD" });
  return { uploaded, status: check.status };
}

async function main() {
  const target =
    process.argv[2] || "question-papers/qepzjqy6lnwc0adoiba6";

  console.log("migrating single asset", target);
  const single = await migratePublicId(target, `${target.split("/").pop()}.pdf`);
  console.log("new url", single.status, single.uploaded.secure_url);

  const matching = await prisma.document.findMany({
    where: { fileUrl: { contains: target.split("/").pop() || target } },
  });
  for (const doc of matching) {
    await prisma.document.update({
      where: { id: doc.id },
      data: {
        fileUrl: single.uploaded.secure_url,
        fileType: "application/pdf",
      },
    });
    console.log("updated db row", doc.title);
  }

  const docs = await prisma.document.findMany({
    where: { fileUrl: { contains: "/image/upload/" } },
  });
  console.log("remaining /image/upload/ docs", docs.length);

  for (const doc of docs) {
    const publicId = parseImageUploadPublicId(doc.fileUrl);
    if (!publicId) continue;
    try {
      console.log("migrating", doc.title, publicId);
      const { uploaded, status } = await migratePublicId(
        publicId,
        doc.fileName || `${publicId.split("/").pop()}.pdf`,
      );
      await prisma.document.update({
        where: { id: doc.id },
        data: {
          fileUrl: uploaded.secure_url,
          fileType: "application/pdf",
        },
      });
      console.log("ok", status, uploaded.secure_url);
    } catch (err) {
      console.error(
        "failed",
        doc.title,
        err instanceof Error ? err.message : err,
      );
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
