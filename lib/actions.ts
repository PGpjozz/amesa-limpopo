"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

function dbReady() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured. Connect PostgreSQL to enable admin CRUD.");
  }
}

export async function createNews(formData: FormData) {
  await requireAdmin();
  dbReady();

  const title = String(formData.get("title") || "");
  const body = String(formData.get("body") || "");
  const excerpt = String(formData.get("excerpt") || "");
  const author = String(formData.get("author") || "AMESA Limpopo");
  const imageUrl = String(formData.get("imageUrl") || "") || null;
  const published = formData.get("published") === "on";

  const parsed = z
    .object({
      title: z.string().min(3),
      body: z.string().min(10),
    })
    .parse({ title, body });

  const slug = slugify(parsed.title);

  await prisma.news.create({
    data: {
      title: parsed.title,
      slug,
      body: parsed.body,
      excerpt: excerpt || null,
      author,
      imageUrl,
      published,
      publishedAt: published ? new Date() : null,
    },
  });

  revalidatePath("/news");
  revalidatePath("/admin/news");
  redirect("/admin/news?flash=created");
}

export async function updateNews(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  const title = String(formData.get("title") || "");
  const body = String(formData.get("body") || "");
  const excerpt = String(formData.get("excerpt") || "");
  const author = String(formData.get("author") || "AMESA Limpopo");
  const imageUrl = String(formData.get("imageUrl") || "") || null;
  const published = formData.get("published") === "on";

  await prisma.news.update({
    where: { id },
    data: {
      title,
      body,
      excerpt: excerpt || null,
      author,
      imageUrl,
      published,
      publishedAt: published ? new Date() : null,
    },
  });

  revalidatePath("/news");
  revalidatePath("/admin/news");
  redirect("/admin/news?flash=updated");
}

export async function deleteNews(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.news.delete({ where: { id } });
  revalidatePath("/news");
  revalidatePath("/admin/news");
  redirect("/admin/news?flash=deleted");
}

export async function createEvent(formData: FormData) {
  await requireAdmin();
  dbReady();

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "");
  const date = String(formData.get("date") || "");
  const time = String(formData.get("time") || "") || null;
  const venue = String(formData.get("venue") || "") || null;
  const imageUrl = String(formData.get("imageUrl") || "") || null;
  const registrationLink = String(formData.get("registrationLink") || "") || null;
  const published = formData.get("published") === "on";

  await prisma.event.create({
    data: {
      title,
      slug: slugify(title),
      description,
      date: new Date(date),
      time,
      venue,
      imageUrl,
      registrationLink,
      published,
    },
  });

  revalidatePath("/events");
  revalidatePath("/admin/events");
  redirect("/admin/events?flash=created");
}

export async function updateEvent(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.event.update({
    where: { id },
    data: {
      title: String(formData.get("title") || ""),
      description: String(formData.get("description") || ""),
      date: new Date(String(formData.get("date") || "")),
      time: String(formData.get("time") || "") || null,
      venue: String(formData.get("venue") || "") || null,
      imageUrl: String(formData.get("imageUrl") || "") || null,
      registrationLink: String(formData.get("registrationLink") || "") || null,
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/events");
  revalidatePath("/admin/events");
  redirect("/admin/events?flash=updated");
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.event.delete({ where: { id } });
  revalidatePath("/events");
  revalidatePath("/admin/events");
  redirect("/admin/events?flash=deleted");
}

export async function createCommitteeMember(formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.committeeMember.create({
    data: {
      name: String(formData.get("name") || ""),
      position: String(formData.get("position") || ""),
      phone: String(formData.get("phone") || "") || null,
      email: String(formData.get("email") || "") || null,
      bio: String(formData.get("bio") || "") || null,
      photoUrl: String(formData.get("photoUrl") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/committee", "page");
  revalidatePath("/admin/committee", "page");
  redirect("/admin/committee?flash=saved");
}

export async function updateCommitteeMember(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.committeeMember.update({
    where: { id },
    data: {
      name: String(formData.get("name") || ""),
      position: String(formData.get("position") || ""),
      phone: String(formData.get("phone") || "") || null,
      email: String(formData.get("email") || "") || null,
      bio: String(formData.get("bio") || "") || null,
      photoUrl: String(formData.get("photoUrl") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/committee", "page");
  revalidatePath("/admin/committee", "page");
  redirect("/admin/committee?flash=saved");
}

export async function deleteCommitteeMember(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.committeeMember.delete({ where: { id } });
  revalidatePath("/committee", "page");
  revalidatePath("/admin/committee", "page");
}

export async function createOlympiadDistrictCoordinator(formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.olympiadDistrictCoordinator.create({
    data: {
      name: String(formData.get("name") || ""),
      district: String(formData.get("district") || ""),
      phone: String(formData.get("phone") || "") || null,
      email: String(formData.get("email") || "") || null,
      photoUrl: String(formData.get("photoUrl") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/olympiads", "page");
  revalidatePath("/admin/olympiad-coordinators", "page");
  redirect("/admin/olympiad-coordinators?flash=saved");
}

export async function updateOlympiadDistrictCoordinator(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.olympiadDistrictCoordinator.update({
    where: { id },
    data: {
      name: String(formData.get("name") || ""),
      district: String(formData.get("district") || ""),
      phone: String(formData.get("phone") || "") || null,
      email: String(formData.get("email") || "") || null,
      photoUrl: String(formData.get("photoUrl") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/olympiads", "page");
  revalidatePath("/admin/olympiad-coordinators", "page");
  redirect("/admin/olympiad-coordinators?flash=saved");
}

export async function deleteOlympiadDistrictCoordinator(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.olympiadDistrictCoordinator.delete({ where: { id } });
  revalidatePath("/olympiads", "page");
  revalidatePath("/admin/olympiad-coordinators", "page");
}

export async function markMessageRead(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.contactMessage.update({
    where: { id },
    data: { read: true },
  });
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages?flash=marked");
}

export async function markMessageUnread(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.contactMessage.update({
    where: { id },
    data: { read: false },
  });
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages?flash=marked");
}

export async function updateRegistrationStatus(
  kind: "olympiad" | "membership",
  id: string,
  formData: FormData,
) {
  await requireAdmin();
  dbReady();
  const status = String(formData.get("status") || "PENDING");
  const adminNotes = String(formData.get("adminNotes") || "") || null;
  const isFinal = status === "APPROVED" || status === "REJECTED";

  const data = {
    status,
    adminNotes,
    reviewedAt: isFinal ? new Date() : null,
  };

  if (kind === "olympiad") {
    await prisma.olympiadRegistration.update({ where: { id }, data });
  } else {
    await prisma.membershipInquiry.update({ where: { id }, data });
  }

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/dashboard");
  redirect("/admin/registrations?flash=marked");
}

export async function approveRegistration(kind: "olympiad" | "membership", id: string, formData: FormData) {
  await requireAdmin();
  dbReady();
  const adminNotes = String(formData.get("adminNotes") || "") || null;
  const data = { status: "APPROVED", adminNotes, reviewedAt: new Date() };

  if (kind === "olympiad") {
    await prisma.olympiadRegistration.update({ where: { id }, data });
  } else {
    await prisma.membershipInquiry.update({ where: { id }, data });
  }

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/dashboard");
  redirect("/admin/registrations?flash=approved");
}

export async function rejectRegistration(kind: "olympiad" | "membership", id: string, formData: FormData) {
  await requireAdmin();
  dbReady();
  const adminNotes = String(formData.get("adminNotes") || "") || null;
  const data = { status: "REJECTED", adminNotes, reviewedAt: new Date() };

  if (kind === "olympiad") {
    await prisma.olympiadRegistration.update({ where: { id }, data });
  } else {
    await prisma.membershipInquiry.update({ where: { id }, data });
  }

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/dashboard");
  redirect("/admin/registrations?flash=rejected");
}

export async function markRegistrationUnderReview(
  kind: "olympiad" | "membership",
  id: string,
  formData: FormData,
) {
  await requireAdmin();
  dbReady();
  const adminNotes = String(formData.get("adminNotes") || "") || null;
  const data = { status: "UNDER_REVIEW", adminNotes, reviewedAt: null };

  if (kind === "olympiad") {
    await prisma.olympiadRegistration.update({ where: { id }, data });
  } else {
    await prisma.membershipInquiry.update({ where: { id }, data });
  }

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/dashboard");
  redirect("/admin/registrations?flash=reviewing");
}

export async function createDocument(formData: FormData) {
  await requireAdmin();
  dbReady();

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "") || null;
  const category = String(formData.get("category") || "OTHER") as
    | "CIRCULAR"
    | "RESOURCE"
    | "OLYMPIAD"
    | "QUESTION_PAPER"
    | "PUBLICATION"
    | "PRESENTATION"
    | "CONFERENCE"
    | "WORKSHOP"
    | "OTHER";
  const fileUrl = String(formData.get("fileUrl") || "");
  const fileName = String(formData.get("fileName") || "document.pdf");
  const fileType = String(formData.get("fileType") || "application/pdf");

  if (!fileUrl || fileUrl === "#") {
    throw new Error("Please upload a valid document file before publishing.");
  }

  await prisma.document.create({
    data: {
      title,
      description,
      category,
      fileUrl,
      fileName,
      fileType,
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/downloads");
  revalidatePath("/resources");
  revalidatePath("/olympiads");
  revalidatePath("/admin/downloads");
  redirect("/admin/downloads?flash=created");
}

export async function updateDocument(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "") || null;
  const category = String(formData.get("category") || "OTHER") as
    | "CIRCULAR"
    | "RESOURCE"
    | "OLYMPIAD"
    | "QUESTION_PAPER"
    | "PUBLICATION"
    | "PRESENTATION"
    | "CONFERENCE"
    | "WORKSHOP"
    | "OTHER";
  const fileUrl = String(formData.get("fileUrl") || "");
  const fileName = String(formData.get("fileName") || "") || undefined;
  const fileType = String(formData.get("fileType") || "") || undefined;

  await prisma.document.update({
    where: { id },
    data: {
      title,
      description,
      category,
      ...(fileUrl ? { fileUrl } : {}),
      ...(fileName ? { fileName } : {}),
      ...(fileType ? { fileType } : {}),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/downloads");
  revalidatePath("/resources");
  revalidatePath("/olympiads");
  revalidatePath("/admin/downloads");
  redirect("/admin/downloads?flash=updated");
}

export async function deleteDocument(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.document.delete({ where: { id } });
  revalidatePath("/downloads");
  revalidatePath("/resources");
  revalidatePath("/olympiads");
  revalidatePath("/admin/downloads");
  redirect("/admin/downloads?flash=deleted");
}

export async function createGalleryImage(formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.galleryImage.create({
    data: {
      title: String(formData.get("title") || ""),
      imageUrl: String(formData.get("imageUrl") || ""),
      category: String(formData.get("category") || "GENERAL") as
        | "EVENTS"
        | "OLYMPIADS"
        | "WORKSHOPS"
        | "CONFERENCES"
        | "GENERAL",
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  redirect("/admin/gallery?flash=created");
}

export async function updateGalleryImage(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  const imageUrl = String(formData.get("imageUrl") || "");

  await prisma.galleryImage.update({
    where: { id },
    data: {
      title: String(formData.get("title") || ""),
      ...(imageUrl ? { imageUrl } : {}),
      category: String(formData.get("category") || "GENERAL") as
        | "EVENTS"
        | "OLYMPIADS"
        | "WORKSHOPS"
        | "CONFERENCES"
        | "GENERAL",
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  redirect("/admin/gallery?flash=updated");
}

export async function deleteGalleryImage(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.galleryImage.delete({ where: { id } });
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  redirect("/admin/gallery?flash=deleted");
}

export async function deleteContactMessage(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages?flash=deleted");
}

export async function deleteNewsletterSubscriber(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.newsletterSubscriber.delete({ where: { id } });
  revalidatePath("/admin/newsletter");
  redirect("/admin/newsletter?flash=deleted");
}

export async function updateSettings(formData: FormData) {
  await requireAdmin();
  dbReady();

  const existingHome = await prisma.homepageContent.findFirst();
  const homeData = {
    heroHeading: String(formData.get("heroHeading") || "") || null,
    heroSubheading: String(formData.get("heroSubheading") || "") || null,
    heroImageUrl: String(formData.get("heroImageUrl") || "") || null,
    heroCtaText: String(formData.get("heroCtaText") || "") || null,
    heroCtaLink: String(formData.get("heroCtaLink") || "") || null,
    mission: String(formData.get("mission") || "") || null,
    vision: String(formData.get("vision") || "") || null,
    statsMembers: Number(formData.get("statsMembers") || 0) || null,
    statsSchools: Number(formData.get("statsSchools") || 0) || null,
    statsEvents: Number(formData.get("statsEvents") || 0) || null,
    statsYears: Number(formData.get("statsYears") || 0) || null,
  };

  if (existingHome) {
    await prisma.homepageContent.update({ where: { id: existingHome.id }, data: homeData });
  } else {
    await prisma.homepageContent.create({ data: homeData });
  }

  const existingContact = await prisma.contactInfo.findFirst();
  const contactData = {
    phone: String(formData.get("phone") || "") || null,
    email: String(formData.get("email") || "") || null,
    address: String(formData.get("address") || "") || null,
    mapEmbedUrl: String(formData.get("mapEmbedUrl") || "") || null,
    facebookUrl: String(formData.get("facebookUrl") || "") || null,
    twitterUrl: String(formData.get("twitterUrl") || "") || null,
    youtubeUrl: String(formData.get("youtubeUrl") || "") || null,
    linkedinUrl: String(formData.get("linkedinUrl") || "") || null,
  };

  if (existingContact) {
    await prisma.contactInfo.update({ where: { id: existingContact.id }, data: contactData });
  } else {
    await prisma.contactInfo.create({ data: contactData });
  }

  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/about");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?flash=saved");
}

export async function createBankAccount(formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.bankAccount.create({
    data: {
      bankName: String(formData.get("bankName") || ""),
      accountNumber: String(formData.get("accountNumber") || ""),
      accountName: String(formData.get("accountName") || "") || null,
      branchCode: String(formData.get("branchCode") || "") || null,
      accountType: String(formData.get("accountType") || "") || null,
      category: String(formData.get("category") || "OLYMPIAD") as
        | "OLYMPIAD"
        | "MEMBERSHIP"
        | "CONFERENCE",
      description: String(formData.get("description") || "") || null,
      reference: String(formData.get("reference") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/olympiads");
  revalidatePath("/membership");
  revalidatePath("/admin/banking");
  redirect("/admin/banking?flash=created");
}

export async function updateBankAccount(id: string, formData: FormData) {
  await requireAdmin();
  dbReady();

  await prisma.bankAccount.update({
    where: { id },
    data: {
      bankName: String(formData.get("bankName") || ""),
      accountNumber: String(formData.get("accountNumber") || ""),
      accountName: String(formData.get("accountName") || "") || null,
      branchCode: String(formData.get("branchCode") || "") || null,
      accountType: String(formData.get("accountType") || "") || null,
      category: String(formData.get("category") || "OLYMPIAD") as
        | "OLYMPIAD"
        | "MEMBERSHIP"
        | "CONFERENCE",
      description: String(formData.get("description") || "") || null,
      reference: String(formData.get("reference") || "") || null,
      order: Number(formData.get("order") || 0),
      published: formData.get("published") === "on",
    },
  });

  revalidatePath("/olympiads");
  revalidatePath("/membership");
  revalidatePath("/admin/banking");
  redirect("/admin/banking?flash=updated");
}

export async function deleteBankAccount(id: string) {
  await requireAdmin();
  dbReady();
  await prisma.bankAccount.delete({ where: { id } });
  revalidatePath("/olympiads");
  revalidatePath("/membership");
  revalidatePath("/admin/banking");
  redirect("/admin/banking?flash=deleted");
}

export async function updateFormSettings(formData: FormData) {
  await requireAdmin();
  dbReady();

  const data = {
    olympiadFeePerLearner: Number(formData.get("olympiadFeePerLearner") || 7),
    rateIndividualSA: Number(formData.get("rateIndividualSA") || 200),
    rateInstitutionalSA: Number(formData.get("rateInstitutionalSA") || 600),
    rateAssociateSA: Number(formData.get("rateAssociateSA") || 75),
    rateIndividualAfrica: Number(formData.get("rateIndividualAfrica") || 260),
    rateNonAfrican: Number(formData.get("rateNonAfrican") || 100),
    rateLifeMembership: Number(formData.get("rateLifeMembership") || 4000),
    membershipPhone: String(formData.get("membershipPhone") || "") || null,
    membershipFax: String(formData.get("membershipFax") || "") || null,
    membershipEmail: String(formData.get("membershipEmail") || "") || null,
    membershipPostalAddress: String(formData.get("membershipPostalAddress") || "") || null,
  };

  const existing = await prisma.formSettings.findFirst();
  if (existing) {
    await prisma.formSettings.update({ where: { id: existing.id }, data });
  } else {
    await prisma.formSettings.create({ data });
  }

  revalidatePath("/olympiads");
  revalidatePath("/membership");
  revalidatePath("/admin/forms");
  redirect("/admin/forms?flash=saved");
}

export async function deleteRegistration(kind: "olympiad" | "membership", id: string) {
  await requireAdmin();
  dbReady();

  if (kind === "olympiad") {
    await prisma.olympiadRegistration.delete({ where: { id } });
  } else {
    await prisma.membershipInquiry.delete({ where: { id } });
  }

  revalidatePath("/admin/registrations");
  revalidatePath("/admin/dashboard");
  redirect("/admin/registrations?flash=deleted");
}
