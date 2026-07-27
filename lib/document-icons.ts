import type { DocumentCategory } from "@prisma/client";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Calculator,
  FileText,
  Presentation,
  Sigma,
  Trophy,
  Shapes,
} from "lucide-react";

export const documentCategoryIcons: Record<DocumentCategory, LucideIcon> = {
  QUESTION_PAPER: Calculator,
  PUBLICATION: BookOpen,
  PRESENTATION: Presentation,
  OLYMPIAD: Trophy,
  CIRCULAR: FileText,
  RESOURCE: Shapes,
  CONFERENCE: Presentation,
  WORKSHOP: Sigma,
  OTHER: FileText,
};

export function getDocumentCategoryIcon(category: DocumentCategory): LucideIcon {
  return documentCategoryIcons[category] ?? FileText;
}
