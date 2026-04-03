"use client"
import Image from "next/image";
import { useEffect, useState } from "react";
// টাইপ ডিফাইন করা
interface FoodItem {
  _id?: string;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
}

const DessertCart = () => {
  // ১. স্টেটে টাইপ বলে দিন: এটি একটি FoodItem এর অ্যারে
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getFoods = async () => {
      try {
        const res = await fetch("http://localhost:5000/dessert"); // পোর্ট ৩০০০
        const data: FoodItem[] = await res.json(); // ডাটা আসার পর টাইপ সেট করা
        setFoods(data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    getFoods();
  }, []);

  if (loading)
    return <p className="text-white text-center mt-10">Loading...</p>;
  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-6">
        Delicious <span className="text-orange-500">Fast Food</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {foods.map((food) => (
          <div
            key={food._id}
            className="bg-gray-800 p-4 rounded-xl border border-gray-700 hover:border-orange-500 transition-all"
          >
            <Image
              src={food.image}
              alt={food.name}
              width={300}
              height={300}
              className="w-full h-48 object-cover rounded-lg mb-3"
            />
            <h2 className="text-xl font-semibold text-white">{food.name}</h2>
            <p className="text-gray-400 text-sm my-2 line-clamp-2">
              {food.description}
            </p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-2xl font-bold text-orange-500">
                ${food.price}
              </span>
              <button className="bg-orange-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700">
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DessertCart;
