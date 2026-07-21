import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const papers = [
  {
    title: "Junior Olympiad Question Paper 2025",
    description: "Previous junior round paper for classroom practice and team preparation.",
    fileUrl: "/documents/olympiad-question-paper-2025-junior.pdf",
    fileName: "olympiad-question-paper-2025-junior.pdf",
  },
  {
    title: "Senior Olympiad Question Paper 2025",
    description: "Previous senior round paper for FET learners and coaches.",
    fileUrl: "/documents/olympiad-question-paper-2025-senior.pdf",
    fileName: "olympiad-question-paper-2025-senior.pdf",
  },
];

async function main() {
  for (const paper of papers) {
    const existing = await prisma.document.findFirst({ where: { fileName: paper.fileName } });
    if (existing) {
      console.log("exists", paper.fileName);
      continue;
    }
    await prisma.document.create({
      data: {
        ...paper,
        category: "QUESTION_PAPER",
        fileType: "application/pdf",
        published: true,
      },
    });
    console.log("created", paper.fileName);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
