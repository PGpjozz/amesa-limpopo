import { getSiteUrl } from "@/lib/site-url";

export const siteConfig = {
  name: "AMESA Limpopo",
  fullName: "Association for Mathematics Education of South Africa — Limpopo",
  description:
    "AMESA Limpopo promotes excellence in mathematics education across Limpopo Province through olympiads, teacher workshops, conferences, circulars, and professional development for schools and educators.",
  url: getSiteUrl(),
  email: "info@amesalimpopo.org.za",
  phone: "+27 15 291 5000",
  address: "c/o University of Limpopo, Turfloop Campus, Polokwane, Limpopo, South Africa",
  nationalUrl: "https://www.amesa.org.za",
  links: {
    facebook: "https://www.facebook.com/amesalimpopo",
    twitter: "https://twitter.com/amesalimpopo",
    youtube: "https://www.youtube.com/@amesalimpopo",
    linkedin: "https://www.linkedin.com/company/amesa",
  },
  twitterHandle: "@amesalimpopo",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/committee", label: "Committee" },
  { href: "/events", label: "Events" },
  { href: "/olympiads", label: "Olympiads" },
  { href: "/membership", label: "Membership" },
  { href: "/resources", label: "Resources" },
  { href: "/downloads", label: "Downloads" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

/** Grouped nav for compact mobile menus */
export const navGroups = [
  {
    label: "About",
    links: [
      { href: "/about", label: "About" },
      { href: "/committee", label: "Committee" },
      { href: "/membership", label: "Membership" },
    ],
  },
  {
    label: "Programmes",
    links: [
      { href: "/events", label: "Events" },
      { href: "/olympiads", label: "Olympiads" },
      { href: "/resources", label: "Resources" },
    ],
  },
  {
    label: "Media",
    links: [
      { href: "/news", label: "News" },
      { href: "/gallery", label: "Gallery" },
      { href: "/downloads", label: "Downloads" },
    ],
  },
] as const;

export const adminNavLinks = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/news", label: "News", icon: "Newspaper" },
  { href: "/admin/events", label: "Events", icon: "Calendar" },
  { href: "/admin/gallery", label: "Gallery", icon: "Images" },
  { href: "/admin/downloads", label: "Downloads", icon: "FileDown" },
  { href: "/admin/committee", label: "Committee", icon: "Users" },
  { href: "/admin/registrations", label: "Registrations", icon: "ClipboardList" },
  { href: "/admin/olympiad-coordinators", label: "District coordinators", icon: "MapPin" },
  { href: "/admin/banking", label: "Banking", icon: "Landmark" },
  { href: "/admin/forms", label: "Forms & Rates", icon: "FileText" },
  { href: "/admin/messages", label: "Messages", icon: "Mail" },
  { href: "/admin/newsletter", label: "Newsletter", icon: "Send" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
] as const;
