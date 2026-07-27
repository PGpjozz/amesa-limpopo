import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

async function main() {
  const publicId = "question-papers/nkjbrzhkwtbrjvyrh79l";
  const zipUrl = cloudinary.utils.download_zip_url({
    public_ids: [publicId],
    resource_type: "image",
    flatten_folders: true,
  });
  console.log("zipUrl", zipUrl);
  const res = await fetch(zipUrl);
  console.log("status", res.status, res.headers.get("content-type"), res.headers.get("x-cld-error"));
  console.log("bytes", (await res.arrayBuffer()).byteLength);
}

main().catch(console.error);
