import JSZip from "jszip";
import { cloudinary } from "@/lib/cloudinary";

export type CloudinaryRef = {
  publicId: string;
  resourceType: "image" | "raw";
};

/** Parse a Cloudinary delivery URL into public_id + resource type. */
export function parseCloudinaryUrl(url: string): CloudinaryRef | null {
  const match = url.match(
    /res\.cloudinary\.com\/[^/]+\/(image|raw|video|auto)\/upload\/(?:[^/]+\/)*?(?:v\d+\/)?(.+)$/i,
  );
  if (!match) return null;

  const resourceType = match[1].toLowerCase() === "raw" ? "raw" : "image";
  let publicId = decodeURIComponent(match[2]);

  // Strip transformation segments that may remain after versionless URLs
  publicId = publicId.replace(/^s--[\w-]+--\//, "");

  // For image resources, public_id usually excludes extension.
  // For raw, extension is part of public_id.
  if (resourceType === "image") {
    publicId = publicId.replace(/\.[a-z0-9]+$/i, "");
  }

  return { publicId, resourceType };
}

/**
 * Prefer Cloudinary's HTTP Date so signed archive URLs stay valid when the
 * local machine clock is skewed (Cloudinary rejects timestamps >1h off).
 */
async function cloudinaryUnixTimestamp(): Promise<number> {
  try {
    const res = await fetch("https://api.cloudinary.com/", { method: "HEAD" });
    const date = res.headers.get("date");
    if (date) {
      const ms = Date.parse(date);
      if (!Number.isNaN(ms)) return Math.floor(ms / 1000);
    }
  } catch {
    // fall through to local clock
  }
  return Math.floor(Date.now() / 1000);
}

/**
 * Fetch file bytes via Cloudinary's authenticated archive API.
 * Needed when account Security settings block public PDF/ZIP delivery (401 ACL).
 */
export async function fetchCloudinaryBytes(ref: CloudinaryRef): Promise<Buffer> {
  const timestamp = await cloudinaryUnixTimestamp();
  const zipUrl = cloudinary.utils.download_zip_url({
    public_ids: [ref.publicId],
    resource_type: ref.resourceType,
    flatten_folders: true,
    timestamp,
  });

  const res = await fetch(zipUrl);
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Cloudinary archive download failed (${res.status})${detail ? `: ${detail.slice(0, 180)}` : ""}`,
    );
  }

  const zip = await JSZip.loadAsync(await res.arrayBuffer());
  const files = Object.values(zip.files).filter((f) => !f.dir);
  if (files.length === 0) {
    throw new Error("Cloudinary archive was empty");
  }

  const preferred =
    files.find((f) => /\.pdf$/i.test(f.name)) ||
    files.find((f) => /\.(doc|docx|xls|xlsx)$/i.test(f.name)) ||
    files[0];

  return Buffer.from(await preferred.async("uint8array"));
}

export function isCloudinaryUrl(url: string) {
  return /res\.cloudinary\.com\//i.test(url);
}
