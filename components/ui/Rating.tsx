import { Star } from "lucide-react";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-3.5 w-3.5"
            fill={i < Math.round(value) ? "var(--color-gold)" : "#E5E1EE"}
            stroke="none"
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-[var(--color-subtext)]">({count})</span>
      )}
    </div>
  );
}
