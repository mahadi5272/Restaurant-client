"use client";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import React from "react";
import { useAuth } from "../context/AuthContext";

type Inputs = {
  email: string;
  name: string;
  password: string;
  image: string;
};

const Page = () => {
  const { signup } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const { email, password, name, image } = data;
    try {
      const result = await signup(email, password);

      const formdata = new FormData();
      formdata.append("image", image[0]);
      const hostImgbb =await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API}`,{
        method:"POST",
        body:formdata
      })
      const responsImgbb =await hostImgbb.json()
      console.log(responsImgbb)
      const Image = responsImgbb?.data?.url
      const userInfo = {
        name: name,
        email: email,
        role: "user",
        Image:Image
        
      };

      const respons = await fetch("http://localhost:5000/user", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(userInfo),
      });
      const dbresult = await respons.json();
      if (dbresult.insertedId) {
        alert("Registration & Database Save Successful!");
      }
      console.log(data);
    } catch (error) {
      console.error(error);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
              {/* Name Field */}
              <label className="label">Name</label>
              <input
                {...register("name", { required: "Name is required" })}
                type="text"
                className="input"
                placeholder="Your Name"
              />
              {/* ✅ errors.name ব্যবহার করুন */}
              {errors.name && (
                <span className="text-red-500 text-xs">
                  {errors.name.message}
                </span>
              )}

              {/* Email Field */}
              <label className="label">Email</label>
              <input
                {...register("email", { required: "Email is required" })}
                type="email"
                className="input"
                placeholder="Email"
              />
              {/* ✅ errors.email ঠিক আছে */}
              {errors.email && (
                <span className="text-red-500 text-xs">
                  {errors.email.message}
                </span>
              )}

              {/* Password Field */}
              <label className="label">Password</label>
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "At least 6 characters" },
                })}
                type="password"
                className="input"
                placeholder="Password"
              />
              {/* ✅ errors.password ব্যবহার করুন */}
              {errors.password && (
                <span className="text-red-500 text-xs">
                  {errors.password.message}
                </span>
              )}

              <label className="label">Select Image</label>
              <input
                {...register("image", { required: "Name is required" })}
                type="file"
                className="file-input file-input-bordered w-full max-w-xs"
              />
              {/* ✅ errors.name ব্যবহার করুন */}
              {errors.name && (
                <span className="text-red-500 text-xs">
                  {errors.name.message}
                </span>
              )}

              <button
                type="submit"
                className="btn bg-orange-600 text-white mt-4"
              >
                Submit
              </button>
            </form>

            <Link href={"/login"}>
              <span className="text-blue-400 cursor-pointer">
                Back to Login
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
