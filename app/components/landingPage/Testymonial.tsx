"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

// টেস্টমোনিয়াল ডাটা
const reviews = [
  {
    id: 1,
    name: "Samiul Islam",
    role: "Food Blogger",
    comment: "The environment is peaceful and the steak was cooked to perfection. Highly recommended!",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    id: 2,
    name: "Anika Rahman",
    role: "Regular Customer",
    comment: "Best pasta in the city! The white sauce was so creamy and delicious.",
    rating: "⭐⭐⭐⭐⭐",
  },
  {
    id: 3,
    name: "Tanvir Ahmed",
    role: "Local Guide",
    comment: "Great service and friendly staff. The dessert menu is a must-try!",
    rating: "⭐⭐⭐⭐",
  },
];

const TestimonialCard = ({ review }: { review: typeof reviews[0] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.1 1"], // কার্ডটি যখন স্ক্রিনে আসবে তখন অ্যানিমেশন শুরু হবে
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="bg-white p-8 rounded-3xl shadow-lg border border-gray-50 flex flex-col items-center text-center space-y-4 hover:shadow-2xl transition-shadow"
    >
      <div className="text-4xl text-orange-500">“</div>
      <p className="text-gray-600 italic leading-relaxed">{review.comment}</p>
      <div className="text-sm">{review.rating}</div>
      <div>
        <h4 className="font-bold text-gray-800">{review.name}</h4>
        <p className="text-xs text-gray-400 uppercase tracking-widest">{review.role}</p>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50 px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl md:text-5xl font-bold mb-16 italic">
          What Our <span className="text-orange-500">Customers</span> Say
        </h2>
        
        {/* গ্রিড লেআউট: মোবাইলে ১টা, ট্যাবে ২টা, ডেক্সটপে ৩টা কার্ড */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;