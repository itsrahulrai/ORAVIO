import type { LucideIcon } from "lucide-react";

export function StatCard({
  icon: Icon,
  label,
  value,
  tone = "primary",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone?: "primary" | "gold" | "success";
}) {
  const toneClass =
    tone === "gold"
      ? "bg-gold-gradient"
      : tone === "success"
      ? "bg-[var(--color-success)]"
      : "bg-brand-gradient";

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 flex items-center gap-4">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white ${toneClass}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xl font-extrabold text-[var(--color-text)]">{value}</p>
        <p className="text-xs text-[var(--color-subtext)]">{label}</p>
      </div>
    </div>
  );
}
