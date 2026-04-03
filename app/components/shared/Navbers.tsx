"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // মেনু ওপেন/ক্লোজ আইকন
import { useAuth } from "@/app/context/AuthContext";

const Navbers = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Fast Foods", href: "/fastFood" },
    { name: "Dessert", href: "/dessert" },
    { name: "Traditional", href: "/TraditionalFood" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* লোগো সেকশন */}
          <Link href={"/"} className="flex-shrink-0 flex items-center group">
            <Image
              src="/Gemini_Generated_Image_4xuoxx4xuoxx4xuo-removebg-preview.png"
              alt="Kabsa House Logo"
              width={110}
              height={70}
              className="object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* ডেস্কটপ মেনু */}
          <div className="hidden md:block">
            <ul className="flex justify-center items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 dark:text-gray-200 hover:text-orange-600 font-medium transition-colors duration-300 text-sm lg:text-base"
                >
                  {link.name}
                </Link>
              ))}
            </ul>
          </div>

          {/* লগইন বাটন এবং মোবাইল মেনু বাটন */}
          <div className="flex items-center gap-3">
            <Link href={'/login'}  className="hidden sm:block bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-orange-700 transition-all shadow-lg active:scale-95">
              Login
            </Link>

            {/* মোবাইল হ্যামবার্গার বাটন */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* মোবাইল মেনু ড্রয়ার (Mobile Menu Drawer) */}
      <div className={`md:hidden absolute w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-all duration-300 ease-in-out ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:text-orange-600 px-4 py-3 rounded-xl font-medium transition-all"
            >
              {link.name}
            </Link>
          ))}
          <Link href={'/login'} className="w-full mt-4 bg-orange-600 text-white py-3 rounded-xl font-bold">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbers;