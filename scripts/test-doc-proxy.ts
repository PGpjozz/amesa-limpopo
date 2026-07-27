import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  fetchCloudinaryBytes,
  parseCloudinaryUrl,
} from "../lib/cloudinary-download";

const prisma = new PrismaClient();

async function main() {
  const doc = await prisma.document.findFirst({
    where: { fileUrl: { contains: "qepzjqy6lnwc0adoiba6" } },
  });
  if (!doc) {
    console.log("no doc");
    return;
  }
  console.log(doc.id, doc.title, doc.fileUrl);
  const ref = parseCloudinaryUrl(doc.fileUrl);
  console.log("ref", ref);
  if (!ref) return;
  const bytes = await fetchCloudinaryBytes(ref);
  console.log("bytes ok", bytes.byteLength);
  console.log("proxy path", `/api/documents/${doc.id}`);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
