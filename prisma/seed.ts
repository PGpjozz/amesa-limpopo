import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@amesalimpopo.org.za").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const hashed = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { password: hashed, role: "ADMIN", name: "AMESA Limpopo Admin" },
    create: {
      email,
      name: "AMESA Limpopo Admin",
      password: hashed,
      role: "ADMIN",
    },
  });

  const email2 = (process.env.ADMIN_EMAIL_2 || "admin2@amesalimpopo.org.za").toLowerCase();
  const password2 = process.env.ADMIN_PASSWORD_2 || "ChangeMe456!";
  const hashed2 = await bcrypt.hash(password2, 12);

  await prisma.user.upsert({
    where: { email: email2 },
    update: { password: hashed2, role: "ADMIN", name: "AMESA Limpopo Admin 2" },
    create: {
      email: email2,
      name: "AMESA Limpopo Admin 2",
      password: hashed2,
      role: "ADMIN",
    },
  });

  const homeCount = await prisma.homepageContent.count();
  if (homeCount === 0) {
    await prisma.homepageContent.create({
      data: {
        heroHeading: "Advancing mathematics education in Limpopo",
        heroSubheading:
          "AMESA Limpopo connects educators, learners, and communities to build stronger mathematics teaching and learning across the province.",
        heroImageUrl: "/images/hero-banner.jpeg",
        heroCtaText: "Explore upcoming events",
        heroCtaLink: "/events",
        mission:
          "To promote quality mathematics education through professional development, research, olympiads, and collaboration among educators in Limpopo.",
        vision:
          "A Limpopo where every learner experiences inspiring, inclusive, and excellent mathematics education.",
        statsMembers: 850,
        statsSchools: 320,
        statsEvents: 48,
        statsYears: 25,
      },
    });
  }

  const contactCount = await prisma.contactInfo.count();
  if (contactCount === 0) {
    await prisma.contactInfo.create({
      data: {
        phone: "+27 15 291 5000",
        email: "info@amesalimpopo.org.za",
        address:
          "c/o University of Limpopo, Turfloop Campus, Polokwane, Limpopo, South Africa",
        mapEmbedUrl:
          "https://maps.google.com/maps?q=University%20of%20Limpopo%20Turfloop&t=&z=14&ie=UTF8&iwloc=&output=embed",
        facebookUrl: "https://www.facebook.com/amesalimpopo",
        twitterUrl: "https://twitter.com/amesalimpopo",
        youtubeUrl: "https://www.youtube.com/@amesalimpopo",
        linkedinUrl: "https://www.linkedin.com/company/amesa",
      },
    });
  }

  if ((await prisma.news.count()) === 0) {
    await prisma.news.createMany({
      data: [
        {
          title: "Provincial Mathematics Olympiad registration opens",
          slug: "olympiad-registration-opens",
          body: "Registration is now open for the AMESA Limpopo Provincial Mathematics Olympiad. Schools are invited to register learners across senior and FET phases via the website form.",
          excerpt: "Schools across Limpopo can now register learners for the provincial olympiad.",
          imageUrl: "/images/hero-conference.jpeg",
          author: "AMESA Limpopo",
          published: true,
          publishedAt: new Date("2026-06-12"),
        },
        {
          title: "Teacher workshop series returns to Polokwane",
          slug: "teacher-workshop-series",
          body: "Our popular professional development series returns with sessions on problem-solving pedagogy, assessment for learning, and classroom technology.",
          excerpt: "Join educators for hands-on sessions on pedagogy and assessment.",
          imageUrl: "/images/gallery-01.jpeg",
          author: "AMESA Limpopo",
          published: true,
          publishedAt: new Date("2026-05-28"),
        },
        {
          title: "New circular: Term 3 mathematics support programme",
          slug: "term-3-support-programme",
          body: "AMESA Limpopo has released guidance for the Term 3 mathematics support programme, including district contact points and workshop schedules.",
          excerpt: "Guidance and schedules for Term 3 mathematics support are now available.",
          imageUrl: "/images/gallery-02.jpeg",
          author: "AMESA Limpopo",
          published: true,
          publishedAt: new Date("2026-05-10"),
        },
      ],
    });
  }

  if ((await prisma.event.count()) === 0) {
    await prisma.event.createMany({
      data: [
        {
          title: "Limpopo Mathematics Teachers Conference",
          slug: "teachers-conference-2026",
          description:
            "A full-day conference featuring keynote speakers, parallel workshops, and networking for mathematics educators across Limpopo.",
          date: new Date("2026-08-22"),
          time: "08:30 – 16:00",
          venue: "University of Limpopo, Turfloop Campus",
          imageUrl: "/images/hero-banner.jpeg",
          registrationLink: "/contact",
          published: true,
        },
        {
          title: "Problem-Solving Workshop for FET Teachers",
          slug: "problem-solving-workshop",
          description:
            "Interactive workshop focused on rich tasks, reasoning, and classroom strategies for Grades 10–12.",
          date: new Date("2026-09-05"),
          time: "09:00 – 13:00",
          venue: "Capricorn District Teacher Centre",
          imageUrl: "/images/gallery-03.jpeg",
          registrationLink: "/contact",
          published: true,
        },
        {
          title: "Junior Olympiad Training Day",
          slug: "junior-olympiad-training",
          description:
            "Training session for learners preparing for the junior mathematics olympiad rounds.",
          date: new Date("2026-09-19"),
          time: "09:00 – 14:00",
          venue: "Polokwane High School",
          imageUrl: "/images/hero-conference.jpeg",
          registrationLink: "/olympiads#register",
          published: true,
        },
      ],
    });
  }

  if ((await prisma.committeeMember.count()) === 0) {
    await prisma.committeeMember.createMany({
      data: [
        {
          name: "Dr. Thandi Mokoena",
          position: "Chairperson",
          phone: "+27 15 268 1000",
          email: "chair@amesalimpopo.org.za",
          bio: "Mathematics education researcher and secondary school curriculum specialist.",
          photoUrl: "/images/chairperson.jpeg",
          order: 1,
          published: true,
        },
        {
          name: "Mr. Kgotso Ndlovu",
          position: "Deputy Chairperson",
          email: "deputy@amesalimpopo.org.za",
          bio: "FET mathematics educator with a passion for olympiad training.",
          order: 2,
          published: true,
        },
        {
          name: "Ms. Lerato Phasha",
          position: "Secretary",
          email: "secretary@amesalimpopo.org.za",
          bio: "Coordinates provincial programmes, circulars, and member communications.",
          order: 3,
          published: true,
        },
        {
          name: "Mr. Johan van Wyk",
          position: "Treasurer",
          email: "treasurer@amesalimpopo.org.za",
          bio: "Manages association finances and funding for educator development.",
          order: 4,
          published: true,
        },
      ],
    });
  }

  if ((await prisma.olympiadDistrictCoordinator.count()) === 0) {
    await prisma.olympiadDistrictCoordinator.createMany({
      data: [
        {
          name: "Makofane TE",
          district: "Sekhukhune East District",
          phone: "+27 76 815 3608",
          email: "MakofaneTE@edu.limpopo.gov.za",
          order: 1,
          published: true,
        },
        {
          name: "Mpyapedi MK",
          district: "Mogalakwena District",
          phone: "+27 72 147 8535",
          email: "MpyapediMK@edu.limpopo.gov.za",
          order: 2,
          published: true,
        },
      ],
    });
  }

  if ((await prisma.document.count()) === 0) {
    await prisma.document.createMany({
      data: [
        {
          title: "Circular 03/2026 — Provincial Olympiad",
          description: "Registration guidelines and dates for the 2026 provincial olympiad.",
          category: "CIRCULAR",
          fileUrl: "/documents/circular-03-2026-olympiad.pdf",
          fileName: "circular-03-2026-olympiad.pdf",
          fileType: "application/pdf",
          published: true,
        },
        {
          title: "Teacher Conference Programme",
          description: "Full programme and workshop schedule for the annual conference.",
          category: "CONFERENCE",
          fileUrl: "/documents/conference-programme-2026.pdf",
          fileName: "conference-programme-2026.pdf",
          fileType: "application/pdf",
          published: true,
        },
        {
          title: "Classroom Problem-Solving Pack",
          description: "Ready-to-use tasks for Grades 8–12 mathematics classrooms.",
          category: "RESOURCE",
          fileUrl: "/documents/problem-solving-pack.pdf",
          fileName: "problem-solving-pack.pdf",
          fileType: "application/pdf",
          published: true,
        },
        {
          title: "Membership Application Guide",
          description: "How to join AMESA Limpopo and connect with national AMESA.",
          category: "OTHER",
          fileUrl: "/documents/membership-application-guide.pdf",
          fileName: "membership-application-guide.pdf",
          fileType: "application/pdf",
          published: true,
        },
        {
          title: "Junior Olympiad Question Paper 2025",
          description: "Previous junior round paper for classroom practice and team preparation.",
          category: "QUESTION_PAPER",
          fileUrl: "/documents/olympiad-question-paper-2025-junior.pdf",
          fileName: "olympiad-question-paper-2025-junior.pdf",
          fileType: "application/pdf",
          published: true,
        },
        {
          title: "Senior Olympiad Question Paper 2025",
          description: "Previous senior round paper for FET learners and coaches.",
          category: "QUESTION_PAPER",
          fileUrl: "/documents/olympiad-question-paper-2025-senior.pdf",
          fileName: "olympiad-question-paper-2025-senior.pdf",
          fileType: "application/pdf",
          published: true,
        },
      ],
    });
  }

  if ((await prisma.galleryImage.count()) === 0) {
    await prisma.galleryImage.createMany({
      data: [
        { title: "Teachers Conference", imageUrl: "/images/gallery-01.jpeg", category: "CONFERENCES", order: 1, published: true },
        { title: "Olympiad sitting", imageUrl: "/images/hero-conference.jpeg", category: "OLYMPIADS", order: 2, published: true },
        { title: "Provincial leadership team", imageUrl: "/images/hero-banner.jpeg", category: "EVENTS", order: 3, published: true },
        { title: "Workshop in session", imageUrl: "/images/gallery-02.jpeg", category: "WORKSHOPS", order: 4, published: true },
        { title: "Learner collaboration", imageUrl: "/images/gallery-03.jpeg", category: "EVENTS", order: 5, published: true },
        { title: "Olympiad flyer", imageUrl: "/images/gallery-04.jpeg", category: "OLYMPIADS", order: 6, published: true },
        { title: "District training", imageUrl: "/images/gallery-05.jpeg", category: "GENERAL", order: 7, published: true },
        { title: "Community engagement", imageUrl: "/images/gallery-06.jpeg", category: "GENERAL", order: 8, published: true },
        { title: "Classroom practice", imageUrl: "/images/gallery-07.jpeg", category: "WORKSHOPS", order: 9, published: true },
        { title: "Conference networking", imageUrl: "/images/gallery-08.jpeg", category: "CONFERENCES", order: 10, published: true },
      ],
    });
  }

  if ((await prisma.formSettings.count()) === 0) {
    await prisma.formSettings.create({
      data: {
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
        membershipPostalAddress: "AMESA Membership\nP.O. Box 54\nWITS\n2050",
      },
    });
  }

  if ((await prisma.bankAccount.count()) === 0) {
    await prisma.bankAccount.createMany({
      data: [
        {
          bankName: "Standard Bank",
          accountNumber: "030124190",
          category: "OLYMPIAD",
          description: "Main account for conferences and seminars",
          order: 1,
          published: true,
        },
        {
          bankName: "Standard Bank",
          accountNumber: "030101824",
          category: "OLYMPIAD",
          order: 2,
          published: true,
        },
        {
          bankName: "ABSA",
          accountNumber: "1640 146601",
          accountName: "AMESA",
          branchCode: "632 005",
          accountType: "Current",
          category: "MEMBERSHIP",
          reference: "Your Name and/or Membership Number",
          order: 1,
          published: true,
        },
      ],
    });
  }

  console.log(`Seeded AMESA Limpopo content. Admins: ${email}, ${email2}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
