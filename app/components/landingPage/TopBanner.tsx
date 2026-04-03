"use client"
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion"; // ১. Framer Motion ইম্পোর্ট
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";

const TopBanner = () => {
  // অ্যানিমেশন ভেরিয়েন্ট (সহজে ম্যানেজ করার জন্য)
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="w-full max-w-6xl py-5  mx-auto  px-4">
        
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative group">
            <Image
              src="/trafficJam.jpg"
              alt="Electricity"
              width={300}
              height={300}
              className="w-full h-[450px] object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center items-start text-white px-10 lg:px-20 text-left">
              
              {/* অ্যানিমেটেড কন্টেন্ট */}
              <motion.h2 
                {...fadeInUp}
                className="text-4xl md:text-5xl font-black mb-4 leading-tight tracking-tight"
              >
                জ্যামের <span className="text-blue-400">ঝামেলা</span> <br /> নেই
              </motion.h2>

              <motion.p 
                {...fadeInUp}
                transition={{ delay: 0.2, duration: 0.6 }} // ২ মিলি-সেকেন্ড দেরি হবে
                className="text-lg md:text-xl opacity-90 mb-8 max-w-md"
              >
                বাজারের জ্যাম ঠেলে আপনাকে আসতে হবে না, আপনার প্রিয় খাবার এখন এক ক্লিকেই ঘরে।
              </motion.p>

              <motion.button 
                {...fadeInUp}
                transition={{ delay: 0.4, duration: 0.6 }} // ৪ মিলি-সেকেন্ড দেরি হবে
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600/60 backdrop-blur-md text-white px-8 py-3 rounded-full font-bold border border-white/20 hover:bg-blue-600 transition-all shadow-lg"
              >
                Pay Now
              </motion.button>
            </div>
          </div>
        </SwiperSlide>

  
        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative group">
            <Image
              src="/Delivery-430x241.avif"
              alt="Water"
              width={300}
              height={300}
              className="w-full h-[450px] object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center items-start text-white px-10 lg:px-20 text-left">
              <motion.h2 {...fadeInUp} className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                ইন্সট্যান্ট<br /> <span className="text-emerald-400">ডেলিভারি</span>
              </motion.h2>
              <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-lg md:text-xl opacity-90 mb-8 max-w-md">
               যখনই মন চাইবে, তখনই অর্ডার করুন। আমাদের রাইডাররা তৈরি আপনার জন্য।
              </motion.p>
              <motion.button {...fadeInUp} transition={{ delay: 0.4 }} className="bg-emerald-600/60 backdrop-blur-md text-white px-8 py-3 rounded-full font-bold border border-white/20 hover:bg-emerald-600 transition-all shadow-lg">
                View Reports
              </motion.button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative group">
            <Image
              src="/instantCoock.webp"
              alt="Internet"
              width={300}
              height={300}
              className="w-full h-[450px] object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center items-start text-white px-10 lg:px-20 text-left">
              <motion.h2 {...fadeInUp} className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                রান্নার  <br /> <span className="text-orange-600">টেনশন শেষ</span>
              </motion.h2>
              <motion.p {...fadeInUp} transition={{ delay: 0.2 }} className="text-lg md:text-xl opacity-90 mb-8 max-w-md">
                হুট করে মেহমান চলে আসা বা অফিসের ক্লান্তিতে রান্নার সময় নেই? আমরা আছি তো!
              </motion.p>
              <motion.button {...fadeInUp} transition={{ delay: 0.4 }} className="bg-orange-600 backdrop-blur-md text-white px-8 py-3 rounded-full font-bold border border-white/20 hover:bg-blue-600 transition-all shadow-lg">
                Get Started
              </motion.button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default TopBanner;