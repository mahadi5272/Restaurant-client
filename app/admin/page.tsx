"use client";
import React from "react";

const page = () => {
  // ১. ফাংশনটিকে async করুন যাতে await ব্যবহার করা যায়
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = e.target;

    const imageFile = form.imageFile.files[0];
    if (!imageFile) {
      return alert("Please select an image first!");
    }

    const formDataImg = new FormData();
    formDataImg.append("image", imageFile);

    const imgbb_url = `https://api.imgbb.com/1/upload?key=62c5d863f568c25b832f3bfa349c7547`;
    try {
      const imgRes = await fetch(imgbb_url, {
        method: "POST",
        body: formDataImg,
      });
      const imgData = await imgRes.json();

      if (imgData.success) {
        const uploadedImageUrl = imgData.data.display_url;
        const category = form.category.value;

        const formData = {
          name: form.name.value,
          price: form.price.value,
          image: uploadedImageUrl,
          category: category,
          description: form.description.value,
        };

        let targetRoute = "";
        if (category === "FastFood") {
          targetRoute = "Fastfood"; // ব্যাকএন্ড রুট: /Fastfood
        } else if (category === "Dessert") {
          targetRoute = "dessert"; // ব্যাকএন্ড রুট: /dessert
        } else if (category === "Traditional") {
          targetRoute = "TraditionalFood"; // ব্যাকএন্ড রুট: /TraditionalFood
        } else {
          targetRoute = "Fastfood"; // Drinks বা অন্য কিছুর জন্য একটি ডিফল্ট রুট
        }

        const serverRes = await fetch(`http://localhost:5000/${targetRoute}`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (serverRes.ok) {
          const result = await serverRes.json();
          console.log("Success:", result);
          alert(`${category} Added Successfully!`);
          form.reset();
        } else {
          alert("Server responded with an error. Please check your backend.");
        }
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to upload. Check your internet or API key.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 w-full max-w-2xl p-8 rounded-2xl shadow-2xl border border-gray-700">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Add New <span className="text-orange-500">Food Item</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm ml-1">Food Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-orange-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm ml-1">Price ($)</label>
              <input
                type="number"
                name="price"
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-orange-500 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm ml-1">Upload Image</label>
              <input
                type="file"
                name="imageFile"
                accept="image/*"
                className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-orange-500 transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm ml-1">Category</label>
              <select
                name="category"
                className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-orange-500 transition-all"
              >
                {/* Value এবং বানানগুলো কন্ডিশনের সাথে মিলিয়ে নিন */}
                <option value="FastFood">Fast Food</option>
                <option value="Traditional">Traditional</option>
                <option value="Dessert">Dessert</option>
                <option value="Drinks">Drinks</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm ml-1">Description</label>
            <textarea
              name="description"
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-orange-500 transition-all"
            ></textarea>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg transform active:scale-95"
            >
              Post Food Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default page;
