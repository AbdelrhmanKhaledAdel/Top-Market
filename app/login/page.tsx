/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import{  Raleway } from "next/font/google";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});

function page() {
  const [eye, setEye] = useState(false);

  return (
    <div className="w-full pt-10 pb-10 bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-4 w-75 shadow-xl rounded-md border-t-4 flex flex-col items-center border-t-[#0f8db3]">
          <h1 className={`${raleway.className} uppercase font-black text-[#0f8db3] mb-5 text-[19px]`}>Login</h1>
          
          <div className="flex flex-col items-start w-full gap-1 mb-2">
            <label className="text-[16px] font-normal">Email</label>
            <input type="email" placeholder="Email Address..." className="p-2 bg-gray-100 w-full outline-none rounded-sm" />
          </div>
          <div className="flex flex-col items-start w-full gap-1 mb-3 relative">
            <label className="text-[16px] font-normal">Password</label>
            <input type={eye ? "text" : "password"} placeholder="Password..." className="p-2 bg-gray-100 w-full outline-none rounded-sm mb-1" />
            <span className="absolute top-10 right-2">
              {eye ? <Eye onClick={() => setEye(false)} className="cursor-pointer" size={18} /> : <EyeOff onClick={() => setEye(true)} className="cursor-pointer" size={18} />}
            </span>
            <p className="text-gray-700 text-[14px]">Don&apos;t have an account? <Link href="/register" className="hover:text-[#0f8db3] duration-300">Sign Up</Link></p>
          </div>
          <button className="p-2 bg-[#0f8db3] rounded-sm text-white w-full cursor-pointer hover:bg-[#0c6d8a] duration-300"  >Login</button>
        </div>
    </div>
  )
}

export default page;