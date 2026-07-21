import type { Metadata } from "next";
import { Card } from "@/components/ui/section";
import { prisma } from "@/lib/prisma";
import { formatDate, cn } from "@/lib/utils";
import { markMessageRead, markMessageUnread } from "@/lib/actions";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Messages" };

export default async function AdminMessagesPage() {
  const messages = process.env.DATABASE_URL
    ? await prisma.contactMessage
        .findMany({ orderBy: { createdAt: "desc" } })
        .catch(() => [])
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Messages</h1>
        <p className="text-amesa-muted">Contact form submissions from the AMESA Limpopo website.</p>
      </div>

      {messages.length === 0 ? (
        <Card className="p-8 text-center text-amesa-muted">
          No messages yet. They will appear here once the database is connected and visitors
          submit the contact form.
        </Card>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <Card
              key={message.id}
              className={cn("p-5", !message.read && "border-amesa-primary/40 bg-amesa-primary/5")}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold">{message.subject || "No subject"}</h2>
                  {!message.read ? (
                    <span className="rounded-full bg-amesa-primary px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                      New
                    </span>
                  ) : null}
                </div>
                <span className="text-xs text-amesa-muted">{formatDate(message.createdAt)}</span>
              </div>
              <p className="text-sm text-amesa-muted">
                From {message.name} · {message.email}
              </p>
              <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{message.message}</p>
              <div className="mt-4">
                {message.read ? (
                  <form action={markMessageUnread.bind(null, message.id)}>
                    <button
                      type="submit"
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                    >
                      Mark unread
                    </button>
                  </form>
                ) : (
                  <form action={markMessageRead.bind(null, message.id)}>
                    <button type="submit" className={cn(buttonVariants({ size: "sm" }))}>
                      Mark as read
                    </button>
                  </form>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
