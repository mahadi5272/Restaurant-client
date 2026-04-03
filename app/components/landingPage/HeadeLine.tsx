"use client";
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { Search } from "lucide-react"; 
import Image from "next/image";

const HeadeLine = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
  };

  return (
    <div className="relative w-full min-h-[600px] flex flex-col items-center justify-center py-20 px-4 overflow-hidden rounded-3xl shadow-2xl">
      
      <Image 
        src={'/pexels-kei-scampa-1201427-10755734.jpg'} 
        alt="Kabsa House Background" 
        fill 
        priority
        className="object-cover z-0 brightness-[0.35]" 
      />

      <div className="relative z-10 flex flex-col items-center justify-center space-y-10 w-full max-w-4xl text-center">
        
        <motion.h1
          {...fadeInUp}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-7xl font-bold leading-tight text-white drop-shadow-md"
        >
          বাজারের জ্যাম <span className="text-orange-500 italic">আর</span> রান্নার ঝামেলা? <br />
          <span className="text-orange-500 italic">সব ছেড়ে দিন</span> আমাদের ওপর!
        </motion.h1>

        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.4 }}
          className="h-14 flex items-center"
        >
          <TypeAnimation
            sequence={[
              "আপনার পছন্দের কাবসা খুঁজুন...", 2000,
              "সবচেয়ে জনপ্রিয় বার্গারগুলো দেখুন...", 2000,
              "দ্রুত ডেলিভারি পান আমাদের সাথে।", 2000,
            ]}
            wrapper="p"
            repeat={Infinity}
            className="text-xl md:text-2xl text-gray-200 font-medium italic opacity-90"
          />
        </motion.div>

        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.6 }}
          className="relative w-full max-w-2xl group px-2"
        >
          <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
            <Search className="w-6 h-6 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="পছন্দের খাবারটি সার্চ করুন..."
            className="w-full pl-16 pr-36 py-6 bg-white/95 backdrop-blur-md border-none rounded-full shadow-2xl focus:ring-4 focus:ring-orange-500/30 outline-none transition-all text-gray-900 text-lg"
          />
          <button className="absolute right-5 top-2.5 bg-orange-600 hover:bg-orange-700 text-white px-10 py-3.5 rounded-full font-bold transition-all active:scale-95 shadow-lg hidden sm:block">
            খুঁজুন
          </button>
        </motion.div>

        <motion.div 
          {...fadeInUp}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-3 text-sm"
        >
          <span className="text-white/80 font-medium">জনপ্রিয়:</span>
          {["Kacchi", "Kabsa", "Burger", "Pizza"].map((tag) => (
            <button 
              key={tag} 
              className="px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-orange-600 hover:border-orange-600 transition-all active:scale-90"
            >
              {tag}
            </button>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default HeadeLine;