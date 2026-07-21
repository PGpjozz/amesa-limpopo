import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

function escapePdf(value) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function makePdf(title, lines) {
  const ops = [
    `BT /F1 18 Tf 50 750 Td (${escapePdf(title)}) Tj`,
    ...lines.map((line, i) => `0 -${i === 0 ? 28 : 18} Td (${escapePdf(line)}) Tj`),
    "ET",
  ].join("\n");

  const objects = [
    "1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n",
    "2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n",
    "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources<< /Font<< /F1 5 0 R >> >> >>endobj\n",
    `4 0 obj<< /Length ${Buffer.byteLength(ops, "utf8")} >>stream\n${ops}\nendstream\nendobj\n`,
    "5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

const dir = join(process.cwd(), "public", "documents");
mkdirSync(dir, { recursive: true });

const files = [
  {
    name: "circular-03-2026-olympiad.pdf",
    title: "AMESA Limpopo Circular 03/2026",
    lines: [
      "Provincial Mathematics Olympiad registration guidelines.",
      "Schools should register learners via the website form.",
      "Contact: info@amesalimpopo.org.za",
    ],
  },
  {
    name: "conference-programme-2026.pdf",
    title: "Teachers Conference Programme 2026",
    lines: [
      "Keynote, workshops, and networking schedule.",
      "Venue: University of Limpopo, Turfloop Campus.",
    ],
  },
  {
    name: "problem-solving-pack.pdf",
    title: "Classroom Problem-Solving Pack",
    lines: [
      "Ready-to-use tasks for Grades 8-12.",
      "Published by AMESA Limpopo for educator use.",
    ],
  },
  {
    name: "membership-application-guide.pdf",
    title: "AMESA Limpopo Membership Guide",
    lines: [
      "How to join AMESA Limpopo and national AMESA.",
      "Benefits include workshops, circulars, and networking.",
    ],
  },
];

for (const file of files) {
  writeFileSync(join(dir, file.name), makePdf(file.title, file.lines));
  console.log("wrote", file.name);
}
