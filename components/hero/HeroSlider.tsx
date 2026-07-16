"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { heroSlides  } from "@/constants/data";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function HeroSlider() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 lg:px-8 pt-6">
      <div className="relative overflow-hidden rounded-2xl">

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          speed={800}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".hero-prev",
            nextEl: ".hero-next",
          }}
          pagination={{
            clickable: true,
            el: ".hero-pagination",
          }}
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-[180px] sm:h-[280px] md:h-[380px] lg:h-[500px] xl:h-[600px]">
                <Image
                  src={slide.image}
                  alt={`Banner ${slide.id}`}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Previous */}
        {/* <button className="hero-prev absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg hover:bg-white">
          <ChevronLeft className="h-5 w-5" />
        </button> */}

        {/* Next */}
        {/* <button className="hero-next absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg hover:bg-white">
          <ChevronRight className="h-5 w-5" />
        </button> */}

        {/* Pagination */}
        <div className="hero-pagination absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2" />

      </div>
    </section>
  );
}