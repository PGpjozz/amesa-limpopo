import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

async function tryId(id: string, resourceType: "raw" | "image") {
  try {
    const meta = await cloudinary.api.resource(id, { resource_type: resourceType });
    console.log("FOUND", resourceType, id, {
      access_mode: meta.access_mode,
      format: meta.format,
      bytes: meta.bytes,
      url: meta.secure_url,
    });
    for (const sign of [false, true]) {
      const u = cloudinary.url(id, {
        resource_type: resourceType,
        type: "upload",
        secure: true,
        sign_url: sign,
      });
      const r = await fetch(u);
      console.log(
        "  ",
        sign ? "signed" : "public",
        r.status,
        r.headers.get("x-cld-error") || r.headers.get("content-type"),
        u,
      );
    }
  } catch (e) {
    const msg =
      typeof e === "object" && e && "error" in e
        ? JSON.stringify((e as { error: unknown }).error)
        : e instanceof Error
          ? e.message
          : String(e);
    console.log("MISS", resourceType, id, msg.slice(0, 120));
  }
}

async function main() {
  const candidates = [
    "question-papers/qepzjqy6lnwc0adoiba6_wrdqjs",
    "question-papers/qepzjqy6lnwc0adoiba6_wrdqjs.pdf",
    "question-papers/qepzjqy6lnwc0adoiba6",
    "question-papers/qepzjqy6lnwc0adoiba6.pdf",
  ];
  for (const id of candidates) {
    await tryId(id, "raw");
    await tryId(id, "image");
  }
}

main().catch(console.error);
