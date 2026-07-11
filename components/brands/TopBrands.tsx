"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { brands } from "@/constants/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import "swiper/css";

export function TopBrands() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pb-8">
      <SectionHeading title="Top Brands" />
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
        slidesPerView={3}
        spaceBetween={16}
        breakpoints={{
          480: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 7 },
        }}
      >
        {brands.map((brand) => (
          <SwiperSlide key={brand.id}>
            <div className="flex h-20 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:border-[var(--color-primary)]/30">
              <span className="text-lg font-black tracking-tight text-[var(--color-text)]">
                {brand.name}
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
