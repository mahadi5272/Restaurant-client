"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";

interface foodItem {
  _id?: string;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

const TrditionalFood = () => {
  const [foods, setfood] = useState<foodItem[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/TraditionalFood")
      .then((res) => res.json())
      .then((data: foodItem[]) => {
        setfood(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 min-h-screen">
      {/* টাইপিং এনিমেশন সেকশন */}
      <div className="text-2xl md:text-4xl font-extrabold flex flex-wrap justify-center gap-2 mb-12 text-center">
        <span className="text-gray-800 dark:text-gray-100">Welcome to</span>
        <TypeAnimation
          sequence={[
            "our Traditional", 4000,
            "our Delicious", 4000,
            "our Special", 4000,
          ]}
          wrapper="span"
          cursor={true}
          repeat={Infinity}
          className="italic text-orange-600 underline decoration-orange-300 decoration-wavy underline-offset-8" 
        />
        <span className="text-gray-800 dark:text-gray-100">Food Shop</span>
      </div>

      {/* ফুড গ্রিড সেকশন */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {foods.map((food) => (
          <div 
            key={food._id} 
            className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col"
          >
            {/* ইমেজ সেকশন - হোভার করলে ইমেজ জুম হবে */}
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={food.image}
                alt={food.name}
                width={400}
                height={300}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                ${food.price}
              </div>
            </div>

            {/* টেক্সট কন্টেন্ট */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-orange-600 transition-colors">
                  {food.name}
                </h3>
                <span className="text-[10px] uppercase tracking-widest bg-orange-100 text-orange-600 px-2 py-0.5 rounded font-bold">
                  {food.category}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
                {food.description}
              </p>

              {/* বাটন সেকশন */}
              <div className="mt-auto">
                <button className="w-full bg-gray-900 dark:bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-600 dark:hover:bg-orange-700 transition-colors shadow-lg active:scale-95 transform">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrditionalFood;