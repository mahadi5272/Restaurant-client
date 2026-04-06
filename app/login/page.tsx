"use client"
import Link from "next/link";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

type Inputs = {
  email: string;
  pass: string;
};

const Page = () => {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    const { email, pass } = data;
    console.log("Email:", email, "Password:", pass);
  
    login(email, pass); 
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
              
              <label className="label">Email</label>
              <input 
                {...register("email", { required: "Email is required" })} 
                type="email" 
                className="input" 
                placeholder="Email" 
              />
              {/* ✅ এরর মেসেজ ইনপুটের বাইরে */}
              {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}

              <label className="label">Password</label>
              <input 
                {...register("pass", { required: "Password is required" })} 
                type="password" 
                className="input" 
                placeholder="Password" 
              />
              {/* ✅ পাসওয়ার্ড এরর চেক */}
              {errors.pass && <span className="text-red-500 text-xs">{errors.pass.message}</span>}

              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">Login</button>
            </form>
            
            <Link href={"/signup"}>
              <span className="text-blue-400 cursor-pointer">Create account</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;