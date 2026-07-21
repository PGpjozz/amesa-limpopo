import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  ClipboardList,
  FileDown,
  Images,
  Mail,
  Newspaper,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { getAdminStats, getLatestNews, getUpcomingEvents } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const [stats, news, events] = await Promise.all([
    getAdminStats(),
    getLatestNews(4),
    getUpcomingEvents(4),
  ]);

  const cards = [
    { label: "News", value: stats.news, href: "/admin/news", icon: Newspaper },
    { label: "Events", value: stats.events, href: "/admin/events", icon: Calendar },
    { label: "Gallery", value: stats.gallery, href: "/admin/gallery", icon: Images },
    { label: "Downloads", value: stats.documents, href: "/admin/downloads", icon: FileDown },
    { label: "Committee", value: stats.committee, href: "/admin/committee", icon: Users },
    { label: "Unread messages", value: stats.messages, href: "/admin/messages", icon: Mail },
    {
      label: "New registrations",
      value: stats.olympiads + stats.memberships,
      href: "/admin/registrations",
      icon: ClipboardList,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-amesa-ink">Dashboard</h1>
        <p className="mt-1 text-amesa-muted">Overview of AMESA Limpopo website content.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card className="flex items-center gap-4 p-5 transition hover:border-amesa-primary/40 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amesa-primary/10 text-amesa-primary">
                <card.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-bold text-amesa-ink">{card.value}</p>
                <p className="text-sm text-amesa-muted">{card.label}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Latest news</h2>
            <Link href="/admin/news" className="text-sm font-medium text-amesa-primary">
              Manage
            </Link>
          </div>
          <ul className="space-y-3">
            {news.map((item) => (
              <li key={item.id} className="border-b border-amesa-border pb-3 last:border-0">
                <p className="font-medium text-amesa-ink">{item.title}</p>
                <p className="text-xs text-amesa-muted">
                  {item.publishedAt ? formatDate(item.publishedAt) : "Draft"}
                </p>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming events</h2>
            <Link href="/admin/events" className="text-sm font-medium text-amesa-primary">
              Manage
            </Link>
          </div>
          <ul className="space-y-3">
            {events.map((event) => (
              <li key={event.id} className="border-b border-amesa-border pb-3 last:border-0">
                <p className="font-medium text-amesa-ink">{event.title}</p>
                <p className="text-xs text-amesa-muted">{formatDate(event.date)}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/news/new" className={cn(buttonVariants({ size: "sm" }))}>
            Add news
          </Link>
          <Link
            href="/admin/events/new"
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
          >
            Add event
          </Link>
          <Link
            href="/admin/gallery"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Upload gallery image
          </Link>
          <Link
            href="/admin/downloads"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Upload document
          </Link>
        </div>
      </Card>
    </div>
  );
}
