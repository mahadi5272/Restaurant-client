"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react"; // আইকন যোগ করা হয়েছে
import { useAuth } from "@/app/context/AuthContext";

const Navbers = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, role } = useAuth();

  const handleLogOut = () => {
    logout();
  };

  // ড্রপডাউন মেনু আইটেম
  const items = (
    <>
      <li className="hover:bg-orange-50 rounded-lg">
        <Link href={"/fastFood"} className="py-2 px-4 block">Fast Foods</Link>
      </li>
      <li className="hover:bg-orange-50 rounded-lg">
        <Link href={"/dessert"} className="py-2 px-4 block">Dessert</Link>
      </li>
      <li className="hover:bg-orange-50 rounded-lg">
        <Link href={"/TraditionalFood"} className="py-2 px-4 block">Traditional</Link>
      </li>
      {/* যদি অ্যাডমিন হয় তবে অ্যাডমিন লিঙ্ক এখানে যোগ হবে */}
      {role === "admin" && (
        <li className="hover:bg-orange-50 rounded-lg border-t border-gray-100 mt-1">
          <Link href={"/admin"} className="py-2 px-4 block font-bold text-orange-600">Admin Page</Link>
        </li>
      )}
    </>
  );

  // অন্যান্য লিঙ্ক
  const other = (
    <div className="flex items-center gap-6">
      <Link href={"/about"} className="text-gray-700 hover:text-orange-600 font-medium transition-all">
        About Us
      </Link>
      <Link href={"/contact"} className="text-gray-700 hover:text-orange-600 font-medium transition-all">
        Contact Us
      </Link>
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* লোগো */}
          <Link href={"/"} className="flex-shrink-0 flex items-center group">
            <Image
              src="/Gemini_Generated_Image_4xuoxx4xuoxx4xuo-removebg-preview.png"
              alt="Logo"
              width={110}
              height={70}
              className="object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* ডেস্কটপ মেনু */}
          <div className="hidden md:flex items-center gap-6">
            <Link href={"/"} className="text-gray-700 hover:text-orange-600 font-medium">
              Home
            </Link>

            {/* ক্যাটাগরি ড্রপডাউন (লগইন থাকলে দেখাবে) */}
            {user && (
              <div className="dropdown dropdown-hover">
                <div tabIndex={0} role="button" className="flex items-center gap-1 text-gray-700 hover:text-orange-600 font-medium py-7 cursor-pointer">
                  Categories <ChevronDown size={14} />
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-white rounded-xl z-50 w-52 p-2 shadow-xl border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  {items}
                </ul>
              </div>
            )}
            
            {other}
          </div>

          {/* লগইন/লগআউট */}
          <div className="flex items-center gap-3">
            {user ? (
              <button onClick={handleLogOut} className="bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-orange-700 transition-all">
                LogOut
              </button>
            ) : (
              <Link href={"/login"} className="bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-orange-700 transition-all">
                Login
              </Link>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* মোবাইল মেনু */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col gap-3 shadow-lg">
          <Link href={"/"} onClick={() => setIsOpen(false)} className="font-medium">Home</Link>
          {user && (
            <div className="pl-4 border-l-2 border-orange-100 flex flex-col gap-2">
               <p className="text-xs font-bold text-gray-400 uppercase">Categories</p>
               <Link href="/fastFood" onClick={() => setIsOpen(false)}>Fast Foods</Link>
               <Link href="/dessert" onClick={() => setIsOpen(false)}>Dessert</Link>
               <Link href="/TraditionalFood" onClick={() => setIsOpen(false)}>Traditional</Link>
            </div>
          )}
          <Link href={"/about"} onClick={() => setIsOpen(false)} className="font-medium">About Us</Link>
          <Link href={"/contact"} onClick={() => setIsOpen(false)} className="font-medium">Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbers;