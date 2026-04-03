"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const page = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* শিরোনাম */}
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold dark:text-white mb-4">
            আমাদের সাথে <span className="text-orange-600 italic">যোগাযোগ</span> করুন
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            আপনার কোনো প্রশ্ন আছে কি? অথবা সরাসরি অর্ডার করতে চান? আমাদের টিম আপনাকে সাহায্য করার জন্য প্রস্তুত।
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* বাম পাশ: যোগাযোগের তথ্য */}
          <motion.div {...fadeInUp} className="space-y-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl space-y-6">
              <h2 className="text-2xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">
                খুঁজে নিন আমাদের
              </h2>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl">
                  <MapPin className="text-orange-600 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white">ঠিকানা</h3>
                  <p className="text-gray-500">জুনুদপুর পোলর গোড়া, সোনাইমুড়ী, নোয়াখালী।</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl">
                  <Phone className="text-orange-600 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white">ফোন করুন</h3>
                  <p className="text-gray-500">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl">
                  <Mail className="text-orange-600 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white">ইমেইল</h3>
                  <p className="text-gray-500">hello@kabsahouse.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl">
                  <Clock className="text-orange-600 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white">খোলা থাকে</h3>
                  <p className="text-gray-500">প্রতিদিন: সকাল 07:০০ - রাত 09:০০</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ডান পাশ: কন্টাক্ট ফর্ম */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">আপনার নাম</label>
                  <input type="text" placeholder="নাম লিখুন" className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ইমেইল এড্রেস</label>
                  <input type="email" placeholder="example@mail.com" className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">বিষয়</label>
                <input type="text" placeholder="কী বিষয়ে লিখতে চান?" className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">আপনার মেসেজ</label>
                <textarea rows={4} placeholder="বিস্তারিত লিখুন..." className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-orange-500 outline-none transition-all dark:text-white resize-none"></textarea>
              </div>
              <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-orange-600/20 active:scale-95 flex items-center justify-center gap-3">
                মেসেজ পাঠান <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default page;