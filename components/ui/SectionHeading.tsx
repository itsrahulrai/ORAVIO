import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  title,
  subtitle,
  href,
  hrefLabel = "View All Products",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-6 flex w-full items-end justify-between gap-4">
      <div className="flex-1">
        <h2 className="text-xl sm:text-2xl md:text-[28px] font-extrabold tracking-tight text-[var(--color-text)]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-[var(--color-subtext)]">
            {subtitle}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="group hidden shrink-0 sm:inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)]"
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}