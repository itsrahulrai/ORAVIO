import { Wallet, Star, ArrowDownLeft, ArrowUpRight, Gift } from "lucide-react";
import { mockWalletTransactions, walletBalance, rewardPoints } from "@/constants/account";
import { formatPrice } from "@/lib/utils";

export default function WalletPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-extrabold text-[var(--color-text)]">Wallet & Rewards</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-brand-gradient p-6 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 mb-3">
            <Wallet className="h-5 w-5" />
          </span>
          <p className="text-xs text-white/70">Wallet Balance</p>
          <p className="text-3xl font-extrabold mt-1">{formatPrice(walletBalance)}</p>
          <p className="text-xs text-white/70 mt-2">Automatically applied at checkout</p>
        </div>
        <div className="rounded-2xl bg-gold-gradient p-6 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 mb-3">
            <Star className="h-5 w-5" />
          </span>
          <p className="text-xs text-white/80">Reward Points</p>
          <p className="text-3xl font-extrabold mt-1">{rewardPoints.toLocaleString()}</p>
          <p className="text-xs text-white/80 mt-2">1,000 points = $10 wallet credit</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
        <div className="flex items-center gap-2 mb-4">
          <Gift className="h-4 w-4 text-[var(--color-primary)]" />
          <h2 className="text-sm font-bold text-[var(--color-text)]">Gift Cards</h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            placeholder="Enter gift card code"
            className="flex-1 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
          />
          <button className="rounded-full bg-brand-gradient px-6 py-2.5 text-sm font-bold text-white">
            Redeem
          </button>
        </div>
        <p className="mt-2 text-xs text-[var(--color-subtext)]">
          You don&apos;t have any gift cards on your account yet.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
        <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Transaction History</h2>
        <div className="space-y-3">
          {mockWalletTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  tx.type === "credit"
                    ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                    : "bg-[var(--color-danger)]/10 text-[var(--color-danger)]"
                }`}
              >
                {tx.type === "credit" ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--color-text)] truncate">{tx.description}</p>
                <p className="text-xs text-[var(--color-subtext)]">
                  {new Date(tx.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <span
                className={`text-sm font-bold ${
                  tx.type === "credit" ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
                }`}
              >
                {tx.type === "credit" ? "+" : "-"}
                {formatPrice(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
