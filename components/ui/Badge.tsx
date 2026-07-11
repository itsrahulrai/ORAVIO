import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "danger",
  className,
}: {
  children: React.ReactNode;
  tone?: "danger" | "success" | "primary" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white",
        tone === "danger" && "bg-[var(--color-danger)]",
        tone === "success" && "bg-[var(--color-success)]",
        tone === "primary" && "bg-brand-gradient",
        tone === "dark" && "bg-[var(--color-text)]",
        className
      )}
    >
      {children}
    </span>
  );
}
