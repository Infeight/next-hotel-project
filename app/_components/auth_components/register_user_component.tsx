"use client";

import { redirect } from "next/navigation";
import Link from "next/link";
import { useState } from "react";



export default function RegisterCard() {

  const [error, setError] = useState<string | null>(null);
 


   async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: formData,
      credentials: 'include'
    });

    if(res.ok){
     redirect("/");
    }

    else{
      const data = await res.json();
      setError(data.error || "Registration failed");
    }

   }

  return (
    <div className="bg-white text-black rounded-3xl shadow-xl p-8 w-full max-w-md">
      
      {/* Heading */}
      <h2 className="text-xl font-semibold text-gray-900">
        Create Account
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Join LUXE_STAY and unlock premium experiences.
      </p>

      {/* Social Signup */}
      <div className="flex flex-col gap-3 mb-4">
        <button className="bg-gray-100 py-3 rounded-full text-sm">
          Continue with Google
        </button>
        <button className="bg-gray-100 py-3 rounded-full text-sm">
          Continue with Apple
        </button>
      </div>

      <div className="text-center text-xs text-gray-400 mb-4">
        OR SIGN UP WITH EMAIL
      </div>

      {/* Name */}

      <form onSubmit={handleSubmit} className="flex flex-col">
      
           <input
        type="text"
        name="userName"
        placeholder="Full Name"
        className="w-full bg-gray-100 px-4 py-3 rounded-full text-sm outline-none mb-3"
      />

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="name@domain.com"
        className="w-full bg-gray-100 px-4 py-3 rounded-full text-sm outline-none mb-3"
      />

      {/* Password */}
      <input
        type="password"
        name="password"
        placeholder="Password"
        className="w-full bg-gray-100 px-4 py-3 rounded-full text-sm outline-none mb-3"
      />

      {/* Confirm Password */}
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        className="w-full bg-gray-100 px-4 py-3 rounded-full text-sm outline-none mb-4"
      />

      {/* Button */}
      <button type="submit" className="w-full bg-teal-700 text-white py-3 rounded-full font-semibold hover:bg-teal-800 transition">
        CREATE ACCOUNT
      </button>
        
      </form>
     

        {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}

      {/* Footer */}
      <p className="text-xs text-gray-500 text-center mt-4">
        Already have an account?{" "}
       <Link href={'/auth/login'}>
        <span className="text-teal-600 cursor-pointer">
          Sign In
        </span>
       </Link>
      </p>
    </div>
  );
}