"use client"; // Next.js App Router-এ এটি অবশ্যই দিতে হবে

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import Image from "next/image";

const Banner = () => {
  const images = [
    "/images (1).jpeg",
    "/images (2).jpeg",
    "/images (3).jpeg",
    "/images (4).jpeg",
    "/images (5).jpeg",
    "/images (6).jpeg",
    "/images (7).jpeg",
    "/images (8).jpeg",
    "/images (10).jpeg",
    "/images (11).jpeg",
  ];

  return (
    <div className="w-full py-10 bg-gray-50">
        <div className="mb-8">
            <h2 className="text-gray-800 font-bold text-6xl text-center">Today <span className="text-orange-500 italic font-bold text-6xl">Available</span> this food</h2>
        </div>
      <Swiper
        modules={[Autoplay, Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        className="mySwiper"
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            {/* কন্টেইনারের হাইট নির্দিষ্ট করে দেওয়া হয়েছে (h-[300px]) */}
            <div className="relative w-full h-[250px] md:h-[350px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src={src}
                alt={`Food Banner ${index + 1}`}
                fill
                priority={index < 3} // প্রথম ৩টি ইমেজ দ্রুত লোড হবে
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
              {/* ইমেজের ওপর হালকা একটি ওভারলে (ঐচ্ছিক) */}
              <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors duration-300"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;