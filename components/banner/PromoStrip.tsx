"use client";

import Image from "next/image";
import Link from "next/link";

export function PromoStrip() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <div className="relative overflow-hidden rounded-2xl">
       <Image
  src="/images/promo-banners/b6.png"
  alt="Promotional Banner"
  width={1900}
  height={180}
  priority
  className="w-full h-auto rounded-2xl"
/>
      </div>
    </section>
  );
}
