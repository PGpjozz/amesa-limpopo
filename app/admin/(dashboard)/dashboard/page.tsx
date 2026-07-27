import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ClipboardList,
  FileDown,
  Images,
  Mail,
  Newspaper,
  Send,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { AdminBadge, AdminPageHeader, DemoModeBanner } from "@/components/admin/page-header";
import {
  getAdminInbox,
  getAdminStats,
  getLatestNews,
  getUpcomingEvents,
} from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import { registrationStatusLabel, registrationStatusTone } from "@/lib/registrations-export";

export const metadata: Metadata = {
  title: "Dashboard",
};

function StatBar({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-amesa-muted">{label}</span>
        <span className="font-semibold text-amesa-ink">
          {value}
          <span className="font-normal text-amesa-muted"> / {total}</span>
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default async function DashboardPage() {
  const [stats, news, events, inbox] = await Promise.all([
    getAdminStats(),
    getLatestNews(5),
    getUpcomingEvents(5),
    getAdminInbox(4),
  ]);

  const attention = stats.messages + stats.olympiads + stats.memberships;

  const cards = [
    { label: "News articles", value: stats.news, href: "/admin/news", icon: Newspaper },
    { label: "Events", value: stats.events, href: "/admin/events", icon: Calendar },
    { label: "Gallery images", value: stats.gallery, href: "/admin/gallery", icon: Images },
    { label: "Downloads", value: stats.documents, href: "/admin/downloads", icon: FileDown },
    { label: "Committee", value: stats.committee, href: "/admin/committee", icon: Users },
    { label: "Subscribers", value: stats.subscribers, href: "/admin/newsletter", icon: Send },
    { label: "Unread messages", value: stats.messages, href: "/admin/messages", icon: Mail, alert: stats.messages > 0 },
    {
      label: "New registrations",
      value: stats.olympiads + stats.memberships,
      href: "/admin/registrations",
      icon: ClipboardList,
      alert: stats.olympiads + stats.memberships > 0,
    },
  ];

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Dashboard"
        description="Overview of AMESA Limpopo website content and inbox activity."
      />
      <DemoModeBanner />

      {attention > 0 ? (
        <Card className="flex flex-col gap-3 border-amesa-primary/30 bg-amesa-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg font-semibold text-amesa-ink">
              {attention} item{attention === 1 ? "" : "s"} need attention
            </p>
            <p className="text-sm text-amesa-muted">
              {stats.messages} unread message{stats.messages === 1 ? "" : "s"},{" "}
              {stats.olympiads} new olympiad registration{stats.olympiads === 1 ? "" : "s"},{" "}
              {stats.memberships} membership application{stats.memberships === 1 ? "" : "s"}{" "}
              pending review.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/messages" className={cn(buttonVariants({ size: "sm" }))}>
              Messages
            </Link>
            <Link
              href="/admin/registrations"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Registrations
            </Link>
          </div>
        </Card>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card
              className={cn(
                "flex h-full items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-amesa-primary/40 hover:shadow-md",
                card.alert && "border-amesa-primary/40",
              )}
            >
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

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="space-y-4 p-6 lg:col-span-1">
          <h2 className="font-heading text-lg font-semibold">Content health</h2>
          <StatBar
            label="Published news"
            value={stats.publishedNews}
            total={stats.news || 1}
            color="bg-amesa-primary"
          />
          <StatBar
            label="Draft news"
            value={stats.draftNews}
            total={stats.news || 1}
            color="bg-amesa-warning"
          />
          <StatBar
            label="Published events"
            value={stats.publishedEvents}
            total={stats.events || 1}
            color="bg-amesa-accent"
          />
          <StatBar
            label="Gallery images"
            value={stats.gallery}
            total={Math.max(stats.gallery, 12)}
            color="bg-amesa-secondary"
          />
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">Inbox preview</h2>
            <Link href="/admin/messages" className="text-sm font-medium text-amesa-primary">
              Open inbox
            </Link>
          </div>
          {inbox.messages.length === 0 &&
          inbox.olympiads.length === 0 &&
          inbox.memberships.length === 0 ? (
            <EmptyState
              title="Inbox is clear"
              description="New contact messages and registrations will appear here."
              className="border-0 bg-slate-50 py-10"
            />
          ) : (
            <ul className="space-y-3">
              {inbox.messages.slice(0, 3).map((message) => (
                <li
                  key={message.id}
                  className="flex items-start justify-between gap-3 border-b border-amesa-border pb-3"
                >
                  <div>
                    <p className="font-medium text-amesa-ink">
                      {message.subject || "Contact message"}
                    </p>
                    <p className="text-xs text-amesa-muted">
                      {message.name} · {formatDate(message.createdAt)}
                    </p>
                  </div>
                  <AdminBadge tone={message.read ? "neutral" : "danger"}>
                    {message.read ? "Read" : "New"}
                  </AdminBadge>
                </li>
              ))}
              {inbox.olympiads.slice(0, 2).map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 border-b border-amesa-border pb-3"
                >
                  <div>
                    <p className="font-medium text-amesa-ink">{item.schoolName}</p>
                    <p className="text-xs text-amesa-muted">
                      Olympiad · {formatDate(item.createdAt)}
                    </p>
                  </div>
                  <AdminBadge tone={registrationStatusTone(item.status)}>
                    {registrationStatusLabel(item.status)}
                  </AdminBadge>
                </li>
              ))}
              {inbox.memberships.slice(0, 2).map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 pb-1">
                  <div>
                    <p className="font-medium text-amesa-ink">{item.fullName}</p>
                    <p className="text-xs text-amesa-muted">
                      Membership · {formatDate(item.createdAt)}
                    </p>
                  </div>
                  <AdminBadge tone={registrationStatusTone(item.status)}>
                    {registrationStatusLabel(item.status)}
                  </AdminBadge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">Latest news</h2>
            <Link href="/admin/news" className="text-sm font-medium text-amesa-primary">
              Manage
            </Link>
          </div>
          {news.length === 0 ? (
            <EmptyState
              title="No news yet"
              description="Publish your first announcement for schools and members."
              actionHref="/admin/news/new"
              actionLabel="Add news"
              className="border-0 bg-slate-50 py-8"
            />
          ) : (
            <ul className="space-y-3">
              {news.map((item) => (
                <li key={item.id} className="border-b border-amesa-border pb-3 last:border-0">
                  <Link
                    href={`/admin/news/${item.id}`}
                    className="group flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium text-amesa-ink group-hover:text-amesa-primary">
                        {item.title}
                      </p>
                      <p className="text-xs text-amesa-muted">
                        {item.publishedAt ? formatDate(item.publishedAt) : "Draft"}
                      </p>
                    </div>
                    <AdminBadge tone={item.published ? "success" : "warning"}>
                      {item.published ? "Live" : "Draft"}
                    </AdminBadge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">Upcoming events</h2>
            <Link href="/admin/events" className="text-sm font-medium text-amesa-primary">
              Manage
            </Link>
          </div>
          {events.length === 0 ? (
            <EmptyState
              title="No upcoming events"
              description="Add a conference, workshop, or training day."
              actionHref="/admin/events/new"
              actionLabel="Add event"
              className="border-0 bg-slate-50 py-8"
            />
          ) : (
            <ul className="space-y-3">
              {events.map((event) => (
                <li key={event.id} className="border-b border-amesa-border pb-3 last:border-0">
                  <Link
                    href={`/admin/events/${event.id}`}
                    className="group flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium text-amesa-ink group-hover:text-amesa-primary">
                        {event.title}
                      </p>
                      <p className="text-xs text-amesa-muted">{formatDate(event.date)}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 text-amesa-muted opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold">Quick actions</h2>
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
          <Link
            href="/admin/settings"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Edit homepage
          </Link>
        </div>
      </Card>
    </div>
  );
}
