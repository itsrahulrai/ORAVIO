import type { Order } from "@/types/account";
import { cn } from "@/lib/utils";

const statusStyles: Record<Order["status"], string> = {
  processing: "bg-[var(--color-warning)]/15 text-[#8A5A00]",
  shipped: "bg-[var(--color-primary)]/10 text-[var(--color-primary)]",
  delivered: "bg-[var(--color-success)]/15 text-[var(--color-success)]",
  cancelled: "bg-[var(--color-danger)]/10 text-[var(--color-danger)]",
};

const statusLabels: Record<Order["status"], string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function OrderStatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-bold", statusStyles[status])}>
      {statusLabels[status]}
    </span>
  );
}
