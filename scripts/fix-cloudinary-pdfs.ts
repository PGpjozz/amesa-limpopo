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

async function downloadPdfBytes(publicId: string) {
  const zipUrl = cloudinary.utils.download_zip_url({
    public_ids: [publicId],
    resource_type: "image",
    flatten_folders: true,
  });
  const res = await fetch(zipUrl);
  if (!res.ok) throw new Error(`zip download ${res.status}`);
  const zip = await JSZip.loadAsync(await res.arrayBuffer());
  const pdfEntry = Object.values(zip.files).find(
    (f) => !f.dir && /\.pdf$/i.test(f.name),
  );
  if (!pdfEntry) {
    // Fall back to first file in the archive
    const first = Object.values(zip.files).find((f) => !f.dir);
    if (!first) throw new Error("zip contained no files");
    return Buffer.from(await first.async("uint8array"));
  }
  return Buffer.from(await pdfEntry.async("uint8array"));
}

async function main() {
  const docs = await prisma.document.findMany({
    where: { fileUrl: { contains: "/image/upload/" } },
  });
  console.log("targets", docs.length);

  for (const doc of docs) {
    const publicId = parseImageUploadPublicId(doc.fileUrl);
    if (!publicId) {
      console.log("skip", doc.title);
      continue;
    }

    try {
      console.log("migrating", doc.title, publicId);
      const buffer = await downloadPdfBytes(publicId);
      console.log("bytes", buffer.byteLength);

      const dataUri = `data:application/pdf;base64,${buffer.toString("base64")}`;
      const uploaded = await cloudinary.uploader.upload(dataUri, {
        folder: "question-papers",
        resource_type: "raw",
        use_filename: true,
        unique_filename: true,
        filename_override: doc.fileName || `${publicId.split("/").pop()}.pdf`,
      });

      await prisma.document.update({
        where: { id: doc.id },
        data: {
          fileUrl: uploaded.secure_url,
          fileType: "application/pdf",
        },
      });

      const check = await fetch(uploaded.secure_url, { method: "HEAD" });
      console.log("ok", check.status, uploaded.secure_url);
    } catch (err) {
      console.error("failed", doc.title, err instanceof Error ? err.message : err);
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
