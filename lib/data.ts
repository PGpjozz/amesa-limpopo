import type {
  BankAccount,
  CommitteeMember,
  Document,
  Event,
  FormSettings,
  GalleryImage,
  HomepageContent,
  News,
  ContactInfo,
  OlympiadDistrictCoordinator,
} from "@prisma/client";
import { unstable_noStore as noStore } from "next/cache";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { siteImages } from "@/lib/images";

const demoHomepage: HomepageContent = {
  id: "demo",
  heroHeading: "Problem-solving, proof, and progress in Limpopo mathematics",
  heroSubheading:
    "AMESA Limpopo supports teachers and learners through olympiads, workshops, conferences, and classroom resources — building confident mathematical thinkers across the province.",
  heroImageUrl: siteImages.heroBanner,
  heroCtaText: "Explore olympiads",
  heroCtaLink: "/olympiads",
  mission:
    "To promote quality mathematics education through professional development, research, olympiads, and collaboration among educators in Limpopo.",
  vision:
    "A Limpopo where every learner experiences inspiring, inclusive, and excellent mathematics education.",
  statsMembers: 850,
  statsSchools: 320,
  statsEvents: 48,
  statsYears: 25,
  updatedAt: new Date(),
};

const demoNews: News[] = [
  {
    id: "n1",
    title: "Provincial Mathematics Olympiad registration opens",
    slug: "olympiad-registration-opens",
    body: "Registration is now open for the AMESA Limpopo Provincial Mathematics Olympiad. Schools are invited to register learners across senior and FET phases.",
    excerpt:
      "Schools across Limpopo can now register learners for the provincial olympiad.",
    imageUrl: siteImages.heroConference,
    author: "AMESA Limpopo",
    published: true,
    publishedAt: new Date("2026-06-12"),
    createdAt: new Date("2026-06-12"),
    updatedAt: new Date("2026-06-12"),
  },
  {
    id: "n2",
    title: "Teacher workshop series returns to Polokwane",
    slug: "teacher-workshop-series",
    body: "Our popular professional development series returns with sessions on problem-solving pedagogy, assessment for learning, and classroom technology.",
    excerpt: "Join educators for hands-on sessions on pedagogy and assessment.",
    imageUrl: siteImages.gallery[0],
    author: "AMESA Limpopo",
    published: true,
    publishedAt: new Date("2026-05-28"),
    createdAt: new Date("2026-05-28"),
    updatedAt: new Date("2026-05-28"),
  },
  {
    id: "n3",
    title: "New circular: Term 3 mathematics support programme",
    slug: "term-3-support-programme",
    body: "AMESA Limpopo has released guidance for the Term 3 mathematics support programme, including district contact points and workshop schedules.",
    excerpt: "Guidance and schedules for Term 3 mathematics support are now available.",
    imageUrl: siteImages.gallery[1],
    author: "AMESA Limpopo",
    published: true,
    publishedAt: new Date("2026-05-10"),
    createdAt: new Date("2026-05-10"),
    updatedAt: new Date("2026-05-10"),
  },
];

const demoEvents: Event[] = [
  {
    id: "e1",
    title: "Limpopo Mathematics Teachers Conference",
    slug: "teachers-conference-2026",
    description:
      "A full-day conference featuring keynote speakers, parallel workshops, and networking for mathematics educators across Limpopo.",
    date: new Date("2026-08-22"),
    time: "08:30 – 16:00",
    venue: "University of Limpopo, Turfloop Campus",
    imageUrl: siteImages.heroBanner,
    registrationLink: "/contact",
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "e2",
    title: "Problem-Solving Workshop for FET Teachers",
    slug: "problem-solving-workshop",
    description:
      "Interactive workshop focused on rich tasks, reasoning, and classroom strategies for Grades 10–12.",
    date: new Date("2026-09-05"),
    time: "09:00 – 13:00",
    venue: "Capricorn District Teacher Centre",
    imageUrl: siteImages.gallery[2],
    registrationLink: "/contact",
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "e3",
    title: "Junior Olympiad Training Day",
    slug: "junior-olympiad-training",
    description:
      "Training session for learners preparing for the junior mathematics olympiad rounds.",
    date: new Date("2026-09-19"),
    time: "09:00 – 14:00",
    venue: "Polokwane High School",
    imageUrl: siteImages.heroConference,
    registrationLink: "/olympiads",
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const demoCommittee: CommitteeMember[] = [
  {
    id: "c1",
    name: "Dr. Thandi Mokoena",
    position: "Chairperson",
    phone: "+27 15 268 1000",
    email: "chair@amesalimpopo.org.za",
    bio: "Mathematics education researcher and secondary school curriculum specialist.",
    photoUrl: siteImages.chairperson,
    order: 1,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "c2",
    name: "Mr. Kgotso Ndlovu",
    position: "Deputy Chairperson",
    phone: null,
    email: "deputy@amesalimpopo.org.za",
    bio: "FET mathematics educator with a passion for olympiad training.",
    photoUrl: null,
    order: 2,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "c3",
    name: "Ms. Lerato Phasha",
    position: "Secretary",
    phone: null,
    email: "secretary@amesalimpopo.org.za",
    bio: "Coordinates provincial programmes, circulars, and member communications.",
    photoUrl: null,
    order: 3,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "c4",
    name: "Mr. Johan van Wyk",
    position: "Treasurer",
    phone: null,
    email: "treasurer@amesalimpopo.org.za",
    bio: "Manages association finances and funding for educator development.",
    photoUrl: null,
    order: 4,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const demoOlympiadCoordinators: OlympiadDistrictCoordinator[] = [
  {
    id: "oc1",
    name: "Makofane TE",
    district: "Sekhukhune East District",
    phone: "+27 76 815 3608",
    email: "MakofaneTE@edu.limpopo.gov.za",
    photoUrl: null,
    order: 1,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "oc2",
    name: "Mpyapedi MK",
    district: "Mogalakwena District",
    phone: "+27 72 147 8535",
    email: "MpyapediMK@edu.limpopo.gov.za",
    photoUrl: null,
    order: 2,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const demoDocuments: Document[] = [
  {
    id: "d1",
    title: "Circular 03/2026 — Provincial Olympiad",
    description: "Registration guidelines and dates for the 2026 provincial olympiad.",
    category: "CIRCULAR",
    fileUrl: "/documents/circular-03-2026-olympiad.pdf",
    fileName: "circular-03-2026-olympiad.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2026-06-01"),
    updatedAt: new Date("2026-06-01"),
  },
  {
    id: "d2",
    title: "Teacher Conference Programme",
    description: "Full programme and workshop schedule for the annual conference.",
    category: "CONFERENCE",
    fileUrl: "/documents/conference-programme-2026.pdf",
    fileName: "conference-programme-2026.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2026-05-20"),
    updatedAt: new Date("2026-05-20"),
  },
  {
    id: "d3",
    title: "Classroom Problem-Solving Pack",
    description: "Ready-to-use tasks for Grades 8–12 mathematics classrooms.",
    category: "RESOURCE",
    fileUrl: "/documents/problem-solving-pack.pdf",
    fileName: "problem-solving-pack.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2026-04-15"),
    updatedAt: new Date("2026-04-15"),
  },
  {
    id: "d4",
    title: "Membership Application Guide",
    description: "How to join AMESA Limpopo and connect with national AMESA.",
    category: "OTHER",
    fileUrl: "/documents/membership-application-guide.pdf",
    fileName: "membership-application-guide.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2026-04-01"),
    updatedAt: new Date("2026-04-01"),
  },
  {
    id: "d5",
    title: "Junior Olympiad Question Paper 2025",
    description: "Previous junior round paper for classroom practice and team preparation.",
    category: "QUESTION_PAPER",
    fileUrl: "/documents/olympiad-question-paper-2025-junior.pdf",
    fileName: "olympiad-question-paper-2025-junior.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2025-11-10"),
    updatedAt: new Date("2025-11-10"),
  },
  {
    id: "d6",
    title: "Senior Olympiad Question Paper 2025",
    description: "Previous senior round paper for FET learners and coaches.",
    category: "QUESTION_PAPER",
    fileUrl: "/documents/olympiad-question-paper-2025-senior.pdf",
    fileName: "olympiad-question-paper-2025-senior.pdf",
    fileType: "application/pdf",
    published: true,
    createdAt: new Date("2025-11-10"),
    updatedAt: new Date("2025-11-10"),
  },
];

const demoGallery: GalleryImage[] = [
  {
    id: "g1",
    title: "Teachers Conference 2025",
    imageUrl: siteImages.gallery[0],
    category: "CONFERENCES",
    published: true,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g2",
    title: "Olympiad sitting",
    imageUrl: siteImages.heroConference,
    category: "OLYMPIADS",
    published: true,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g3",
    title: "Provincial leadership team",
    imageUrl: siteImages.heroBanner,
    category: "EVENTS",
    published: true,
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g4",
    title: "Workshop in session",
    imageUrl: siteImages.gallery[1],
    category: "WORKSHOPS",
    published: true,
    order: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g5",
    title: "Learner collaboration",
    imageUrl: siteImages.gallery[2],
    category: "EVENTS",
    published: true,
    order: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g6",
    title: "District training day",
    imageUrl: siteImages.gallery[3],
    category: "GENERAL",
    published: true,
    order: 6,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g7",
    title: "Mathematics exhibition",
    imageUrl: siteImages.gallery[4],
    category: "EVENTS",
    published: true,
    order: 7,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g8",
    title: "Community engagement",
    imageUrl: siteImages.gallery[5],
    category: "GENERAL",
    published: true,
    order: 8,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g9",
    title: "Classroom practice",
    imageUrl: siteImages.gallery[6],
    category: "WORKSHOPS",
    published: true,
    order: 9,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "g10",
    title: "Conference networking",
    imageUrl: siteImages.gallery[7],
    category: "CONFERENCES",
    published: true,
    order: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
const demoContact: ContactInfo = {
  id: "contact",
  phone: "+27 15 291 5000",
  email: "info@amesalimpopo.org.za",
  address: "c/o University of Limpopo, Turfloop Campus, Polokwane, Limpopo, South Africa",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=University%20of%20Limpopo%20Turfloop&t=&z=14&ie=UTF8&iwloc=&output=embed",
  facebookUrl: "https://www.facebook.com/amesalimpopo",
  twitterUrl: "https://twitter.com/amesalimpopo",
  youtubeUrl: "https://www.youtube.com/@amesalimpopo",
  linkedinUrl: "https://www.linkedin.com/company/amesa",
  updatedAt: new Date(),
};

const demoFormSettings: FormSettings = {
  id: "demo",
  olympiadFeePerLearner: 7,
  rateIndividualSA: 200,
  rateInstitutionalSA: 600,
  rateAssociateSA: 75,
  rateIndividualAfrica: 260,
  rateNonAfrican: 100,
  rateLifeMembership: 4000,
  membershipPhone: "011 484 8917",
  membershipFax: "086 402 3591",
  membershipEmail: "membership@amesa.org.za",
  membershipPostalAddress: "AMESA Membership, P.O. Box 54, WITS, 2050",
  updatedAt: new Date(),
};

const demoBankAccounts: BankAccount[] = [
  {
    id: "ba1",
    bankName: "Standard Bank",
    accountNumber: "030124190",
    accountName: null,
    branchCode: null,
    accountType: null,
    category: "OLYMPIAD",
    description: "Main account for conferences and seminars",
    reference: null,
    order: 1,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "ba2",
    bankName: "Standard Bank",
    accountNumber: "030101824",
    accountName: null,
    branchCode: null,
    accountType: null,
    category: "OLYMPIAD",
    description: null,
    reference: null,
    order: 2,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "ba3",
    bankName: "ABSA",
    accountNumber: "1640 146601",
    accountName: "AMESA",
    branchCode: "632 005",
    accountType: "Current",
    category: "MEMBERSHIP",
    description: null,
    reference: "Your Name and/or Membership Number",
    order: 1,
    published: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

async function withFallback<T>(query: () => Promise<T>, fallback: T): Promise<T> {
  try {
    if (!process.env.DATABASE_URL) return fallback;
    return await query();
  } catch (error) {
    // Prefer live DB when configured; demo fallback only for local preview without DB.
    console.error("[data] query failed, using fallback:", error);
    return fallback;
  }
}

export async function getHomepageContent() {
  return withFallback(async () => {
    const content = await prisma.homepageContent.findFirst();
    return content ?? demoHomepage;
  }, demoHomepage);
}

export async function getLatestNews(take = 3) {
  return withFallback(
    () =>
      prisma.news.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        take,
      }),
    demoNews.slice(0, take),
  );
}

export async function getAllNews() {
  return withFallback(
    () =>
      prisma.news.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
      }),
    demoNews,
  );
}

export async function getNewsBySlug(slug: string) {
  return withFallback(
    () => prisma.news.findFirst({ where: { slug, published: true } }),
    demoNews.find((n) => n.slug === slug) ?? null,
  );
}

export async function getUpcomingEvents(take = 3) {
  return withFallback(
    () =>
      prisma.event.findMany({
        where: { published: true, date: { gte: new Date() } },
        orderBy: { date: "asc" },
        take,
      }),
    demoEvents.slice(0, take),
  );
}

export async function getAllEvents() {
  return withFallback(
    () =>
      prisma.event.findMany({
        where: { published: true },
        orderBy: { date: "asc" },
      }),
    demoEvents,
  );
}

export async function getEventBySlug(slug: string) {
  return withFallback(
    () => prisma.event.findFirst({ where: { slug, published: true } }),
    demoEvents.find((e) => e.slug === slug) ?? null,
  );
}

export async function getCommitteeMembers() {
  // Request-time only — do not call from generateStaticParams.
  await connection();
  noStore();
  return withFallback(
    () =>
      prisma.committeeMember.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
      }),
    demoCommittee,
  );
}

export async function getOlympiadDistrictCoordinators() {
  return withFallback(
    () =>
      prisma.olympiadDistrictCoordinator.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
      }),
    demoOlympiadCoordinators,
  );
}

export async function getDocuments(category?: Document["category"]) {
  return withFallback(
    () =>
      prisma.document.findMany({
        where: {
          published: true,
          ...(category ? { category } : {}),
        },
        orderBy: { createdAt: "desc" },
      }),
    category ? demoDocuments.filter((d) => d.category === category) : demoDocuments,
  );
}

export async function getGalleryImages(category?: GalleryImage["category"]) {
  return withFallback(
    () =>
      prisma.galleryImage.findMany({
        where: {
          published: true,
          ...(category ? { category } : {}),
        },
        orderBy: { order: "asc" },
      }),
    category ? demoGallery.filter((g) => g.category === category) : demoGallery,
  );
}

export async function getContactInfo() {
  return withFallback(async () => {
    const info = await prisma.contactInfo.findFirst();
    return info ?? demoContact;
  }, demoContact);
}

export async function getFormSettings() {
  return withFallback(async () => {
    const settings = await prisma.formSettings.findFirst();
    return settings ?? demoFormSettings;
  }, demoFormSettings);
}

export async function getBankAccounts(category?: BankAccount["category"]) {
  return withFallback(
    () =>
      prisma.bankAccount.findMany({
        where: {
          published: true,
          ...(category ? { category } : {}),
        },
        orderBy: { order: "asc" },
      }),
    category ? demoBankAccounts.filter((a) => a.category === category) : demoBankAccounts,
  );
}

export async function getAdminStats() {
  return withFallback(
    async () => {
      const [
        news,
        events,
        gallery,
        documents,
        messages,
        committee,
        olympiads,
        memberships,
        subscribers,
        publishedNews,
        draftNews,
        publishedEvents,
      ] = await Promise.all([
        prisma.news.count(),
        prisma.event.count(),
        prisma.galleryImage.count(),
        prisma.document.count(),
        prisma.contactMessage.count({ where: { read: false } }),
        prisma.committeeMember.count(),
        prisma.olympiadRegistration.count({
          where: { status: { in: ["NEW", "PENDING", "UNDER_REVIEW"] } },
        }),
        prisma.membershipInquiry.count({
          where: { status: { in: ["NEW", "PENDING", "UNDER_REVIEW"] } },
        }),
        prisma.newsletterSubscriber.count(),
        prisma.news.count({ where: { published: true } }),
        prisma.news.count({ where: { published: false } }),
        prisma.event.count({ where: { published: true } }),
      ]);
      return {
        news,
        events,
        gallery,
        documents,
        messages,
        committee,
        olympiads,
        memberships,
        subscribers,
        publishedNews,
        draftNews,
        publishedEvents,
      };
    },
    {
      news: 3,
      events: 3,
      gallery: 10,
      documents: 4,
      messages: 0,
      committee: 4,
      olympiads: 0,
      memberships: 0,
      subscribers: 0,
      publishedNews: 3,
      draftNews: 0,
      publishedEvents: 3,
    },
  );
}

export async function getAdminInbox(take = 5) {
  return withFallback(
    async () => {
      const [messages, olympiads, memberships] = await Promise.all([
        prisma.contactMessage.findMany({
          orderBy: { createdAt: "desc" },
          take,
        }),
        prisma.olympiadRegistration.findMany({
          where: { status: { in: ["NEW", "PENDING", "UNDER_REVIEW"] } },
          orderBy: { createdAt: "desc" },
          take,
        }),
        prisma.membershipInquiry.findMany({
          where: { status: { in: ["NEW", "PENDING", "UNDER_REVIEW"] } },
          orderBy: { createdAt: "desc" },
          take,
        }),
      ]);
      return { messages, olympiads, memberships };
    },
    { messages: [], olympiads: [], memberships: [] },
  );
}
