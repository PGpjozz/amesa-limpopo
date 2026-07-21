import Link from "next/link";
import type { ContactInfo } from "@prisma/client";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  contact: Pick<ContactInfo, "facebookUrl" | "twitterUrl" | "youtubeUrl" | "linkedinUrl">;
  className?: string;
  iconClassName?: string;
};

const items = [
  { key: "facebookUrl" as const, label: "Facebook", short: "f" },
  { key: "twitterUrl" as const, label: "Twitter / X", short: "X" },
  { key: "youtubeUrl" as const, label: "YouTube", short: "YT" },
  { key: "linkedinUrl" as const, label: "LinkedIn", short: "in" },
];

export function SocialLinks({ contact, className, iconClassName }: SocialLinksProps) {
  const links = items.filter((item) => contact[item.key]);
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ key, label, short }) => (
        <li key={key}>
          <Link
            href={contact[key]!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center rounded-xl border border-white/15 px-2 text-xs font-bold text-white/80 transition hover:bg-white/10 hover:text-white",
              iconClassName,
            )}
          >
            {short}
          </Link>
        </li>
      ))}
    </ul>
  );
}
