import type { DocumentCategory } from "@prisma/client";

export const documentCategoryLabels: Record<DocumentCategory, string> = {
  CIRCULAR: "Circular",
  RESOURCE: "Resource",
  OLYMPIAD: "Olympiad",
  QUESTION_PAPER: "Question paper",
  PUBLICATION: "Publication",
  PRESENTATION: "Presentation",
  CONFERENCE: "Conference",
  WORKSHOP: "Workshop",
  OTHER: "Other",
};

export const documentCategoryOptions: { value: DocumentCategory; label: string }[] = [
  { value: "QUESTION_PAPER", label: "Question paper" },
  { value: "PUBLICATION", label: "Publication" },
  { value: "PRESENTATION", label: "Presentation" },
  { value: "CIRCULAR", label: "Circular" },
  { value: "OLYMPIAD", label: "Olympiad" },
  { value: "RESOURCE", label: "Resource" },
  { value: "CONFERENCE", label: "Conference" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "OTHER", label: "Other" },
];
