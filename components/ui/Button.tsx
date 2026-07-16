import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-300 overflow-hidden active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-50 disabled:pointer-events-none",
        size === "sm" && "px-4 py-2 text-xs",
        size === "md" && "px-6 py-3 text-sm",
        size === "lg" && "px-8 py-4 text-base",
        variant === "primary" &&
          "bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(108,44,247,0.6)] hover:shadow-[0_12px_28px_-6px_rgba(255,79,162,0.55)] hover:-translate-y-0.5",
        variant === "secondary" &&
          "bg-[var(--color-text)] text-white hover:bg-black",
        variant === "outline" &&
          "border-2 border-white/70 text-white hover:bg-white/10",
        variant === "ghost" &&
          "text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10",
       variant === "gold" &&
        "bg-[#C89B3C] text-white shadow-lg hover:bg-[#B88A2A] hover:-translate-y-0.5",
        className
      )}
      {...props}
    />
  );
}
