"use client";
import { color } from "motion";
import Image from "next/image";
import React from "react";
import { TypeAnimation } from "react-type-animation";

const OurChef = () => {
  return (
    <div className="w-full relative h-[450px] md:h-[600px] overflow-hidden flex items-center justify-center md:justify-end md:pr-20">
      {/* ব্যাকগ্রাউন্ড শেফ ইমেজ */}
      <Image
        src="/fun-3d-cartoon-illustration-indian-260nw-2512071047.webp"
        alt="Chef Background"
        fill
        priority
        className="object-cover z-0"
      />

      {/* রেসপন্সিভ হোয়াইট বোর্ড (টেক্সট কন্টেইনার) */}
      <div className="relative z-10 w-[85%] opacity-60 lg:opacity-100 md:bg-black/10 bg-black/10 md:w-[500px] lg:bg-white/90 backdrop-blur-sm p-6 md:p-10 rounded-2xl shadow-2xl border border-gray-100 transition-all">
        {/* বোর্ডের ভেতরের টেক্সট */}
        <h1 className="text-2xl md:text-4xl font-bold italic text-center mb-4 text-gray-800"> Meet Our <span className="text-orange-500 text-5xl"> Master </span>Chef
        </h1>
        <TypeAnimation
          className="text-sm md:text-base font-semibold text-gray-600 text-center leading-relaxed"
          sequence={[
            1000, // wait 1s before replacing "Mice" with "Hamsters"
            "Bringing the art of culinary excellence to your plate.",
            1000,
            "With over 15 years of experience in world-class kitchens, our Head Chef leads a passionate team to create unforgettable flavors using fresh,",
            1000,
            "local ingredients and authentic recipes.",
            1000,
          ]}
          wrapper="span"
          speed={50}
          style={{ fontSize: "2em", display: "inline-block" }}
          repeat={Infinity}
        />
        {/* নিচের ছোট ডেকোরেশন (ঐচ্ছিক) */}
        <div className="mt-4 flex justify-center">
          <div className="w-12 h-1 bg-orange-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default OurChef;
