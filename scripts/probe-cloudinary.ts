import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

console.log("cloud", process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);

const publicId = "question-papers/nkjbrzhkwtbrjvyrh79l";

async function main() {
  try {
    const meta = await cloudinary.api.resource(publicId, {
      resource_type: "image",
    });
    console.log("meta", {
      public_id: meta.public_id,
      format: meta.format,
      bytes: meta.bytes,
      secure_url: meta.secure_url,
      resource_type: meta.resource_type,
    });
  } catch (e) {
    console.error("api.resource failed", e instanceof Error ? e.message : e);
  }

  const signed = cloudinary.url(publicId, {
    resource_type: "image",
    type: "upload",
    sign_url: true,
    secure: true,
    format: "pdf",
  });
  console.log("signed", signed);

  const res = await fetch(signed);
  console.log(
    "signed status",
    res.status,
    res.headers.get("content-type"),
    res.headers.get("x-cld-error"),
  );

  const unsigned = `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${publicId}.pdf`;
  const res2 = await fetch(unsigned);
  console.log("unsigned status", res2.status, res2.headers.get("x-cld-error"));
}

main().catch(console.error);
