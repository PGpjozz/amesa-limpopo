import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

function isDocumentUpload(file: File) {
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return (
    type === "application/pdf" ||
    type.includes("officedocument") ||
    type.includes("msword") ||
    type.includes("ms-excel") ||
    type.includes("spreadsheet") ||
    /\.(pdf|doc|docx|xls|xlsx)$/i.test(name)
  );
}

/** Public download URL for raw (PDF/docs) or image assets. */
export function publicCloudinaryUrl(publicId: string, resourceType: "raw" | "image" | "auto" = "image") {
  return cloudinary.url(publicId, {
    resource_type: resourceType === "auto" ? "image" : resourceType,
    type: "upload",
    secure: true,
  });
}

export async function uploadToCloudinary(
  file: File,
  folder = "amesa-limpopo",
): Promise<{ url: string; publicId: string }> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const mime = file.type || (isDocumentUpload(file) ? "application/pdf" : "application/octet-stream");
  const base64 = `data:${mime};base64,${buffer.toString("base64")}`;

  // PDFs uploaded as "image" are often blocked on Cloudinary free plans (401 ACL).
  // Upload documents as "raw" so public download links work.
  const resourceType = isDocumentUpload(file) ? "raw" : "image";

  const result = await cloudinary.uploader.upload(base64, {
    folder,
    resource_type: resourceType,
    use_filename: true,
    unique_filename: true,
    filename_override: file.name || undefined,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}
