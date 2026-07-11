"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Gift, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});
type FormValues = z.infer<typeof schema>;

export function Newsletter() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-6 sm:px-12 py-10 flex flex-wrap items-center justify-between gap-8">
        <div className="relative z-10 max-w-md text-white">
          <h3 className="text-2xl sm:text-3xl font-extrabold">Subscribe to Our Newsletter</h3>
          <p className="mt-2 text-sm text-white/80">
            Get the latest updates on new arrivals, deals and more.
          </p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-5 flex flex-col sm:flex-row gap-3 max-w-md"
            noValidate
          >
            <div className="flex-1">
              <input
                {...register("email")}
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-full px-5 py-3 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-subtext)]"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-yellow-200">{errors.email.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              {sent ? "Subscribed!" : "Subscribe"}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-white/15"
        >
          <Gift className="h-14 w-14 text-white" />
        </motion.div>

        <div className="absolute -left-10 -bottom-10 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
      </div>
    </section>
  );
}
