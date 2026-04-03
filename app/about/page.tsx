"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const page = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen">
      {/* ১. Hero Section - ঐতিহ্যের ছোঁয়া */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/pexels-ummu-48170344-12106425.jpg" 
          alt="About Kabsa House"
          fill 
          className="object-cover brightness-[0.3]"
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            {...fadeInUp}
            className="text-4xl md:text-6xl  font-extrabold text-white mb-4"
          >
            আমাদের <span className="text-orange-600 italic">গল্প</span>
          </motion.h1>
          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto"
          >
            ঐতিহ্যের স্বাদ আর আতিথেয়তার এক অনন্য মিলনস্থল—কাবসা হাউস।
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
        
        {/* ২. Our Story - সহজ ও সাবলীল বর্ণনা */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 dark:text-white">
              শখ থেকে <span className="text-orange-600">স্বপ্নের</span> শুরু...
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              <p>
                অনেকদিন ধরেই আমরা ভাবছিলাম এমন একটা জায়গা করার, যেখানে মানুষ এসে একদম ঘরের রান্নার মতো তৃপ্তি পাবে। সেই ভাবনা থেকেই কাবসা হাউস-এর পথচলা শুরু। 
              </p>
              <p>
                আমরা চেয়েছি অ্যারাবিয়ান রান্নার সেই রাজকীয় স্বাদ আর আমাদের দেশি আতিথেয়তাকে এক সুতোয় বাঁধতে। বাজারে গিয়ে জ্যামে বসে থাকা বা রান্নার ঝামেলা ছাড়াই আপনি যেন সেরা স্বাদ পান, সেটাই আমাদের মূল লক্ষ্য।
              </p>
            </div>
          </motion.div>
          <motion.div 
            {...fadeInUp}
            className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="/banner.jpg" 
              alt="Cooking Art"
              fill 
              className="object-cover"
            />
          </motion.div>
        </section>

        {/* ৩. Why We Are Different - বেনিফিট হাইলাইট */}
        <section className="bg-gray-50 dark:bg-gray-900 rounded-[3rem] p-10 md:p-20 shadow-inner">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold dark:text-white">আমরা কেন <span className="text-orange-600 italic font-serif">আলাদা?</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🥘", title: "আসল মশলা", desc: "কাবসার সেই বিশেষ ঘ্রাণের জন্য আমরা খাঁটি মশলা ব্যবহার করি, কোনো কৃত্রিম রঙ ছাড়াই।" },
              { icon: "🚀", title: "দ্রুত ডেলিভারি", desc: "হুটহাট খিদে পাওয়া বা মেহমান আসা? কয়েক ক্লিকেই রেডি ধোঁয়া ওঠা গরম কাবসা আপনার দরজায়।" },
              { icon: "👨‍🍳", title: "মমতার রান্না", desc: "আমাদের প্রতিটি থালা সাজানো হয় অনেক যত্ন আর ভালোবাসা দিয়ে, যেন আপনি প্রতি লোকমায় ঐতিহ্যের স্বাদ পান।" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.2 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-3xl text-center shadow-lg border-b-4 border-orange-600 hover:-translate-y-2 transition-all"
              >
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ৪. Mission & Vision */}
        <section className="text-center max-w-4xl mx-auto space-y-8 py-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl font-bold mb-4 dark:text-white text-orange-600">আমাদের লক্ষ্য</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 italic font-medium">
              আমাদের স্বপ্নটা খুব বড় কিছু না—আমরা চাই যখনই কেউ ভালো কাবসার কথা ভাববে, তার মাথায় যেন সবার আগে আমাদের নামটাই আসে।
            </p>
          </motion.div>
        </section>

      </div>
    </div>
  );
};

export default page;