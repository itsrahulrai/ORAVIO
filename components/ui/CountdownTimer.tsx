"use client";

import { useEffect, useState } from "react";

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownTimer({ hours = 50 }: { hours?: number }) {
  const [target] = useState(() => Date.now() + hours * 60 * 60 * 1000);
  const [time, setTime] = useState(() => getRemaining(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units: [string, number][] = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Min", time.minutes],
    ["Sec", time.seconds],
  ];

return (
  <div className="flex items-center gap-2" aria-label="Deal ends in">
    {units.map(([label, value], i) => (
      <div key={label} className="flex items-center gap-2">
        <div className="flex min-w-[48px] flex-col items-center rounded-lg bg-[var(--color-text)] px-3 py-2 text-white">
          <span className="text-base font-bold tabular-nums leading-none">
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-wider text-white/60">
            {label}
          </span>
        </div>

        {i < units.length - 1 && (
          <span className="text-[var(--color-subtext)] text-lg font-bold">
            :
          </span>
        )}
      </div>
    ))}
  </div>
);
}
