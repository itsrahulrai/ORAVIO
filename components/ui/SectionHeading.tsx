import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  title,
  subtitle,
  href,
  hrefLabel = "View All",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl sm:text-2xl md:text-[28px] font-extrabold tracking-tight text-[var(--color-text)]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--color-subtext)]">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="group hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] whitespace-nowrap"
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
