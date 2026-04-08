"use client";

import Link from "next/link";
import { useState } from "react";
import { redirect } from "next/navigation";

export default function LoginCard() {

  const [error, setError] = useState<string | null>(null);
   

     async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
      event.preventDefault();
  
      const formData = new FormData(event.currentTarget);
  
      const res = await fetch("/api/auth/login", {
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
    <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
      
      <h2 className="text-xl font-semibold text-gray-900">
        Welcome back
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Please enter your details to continue your journey.
      </p>

      {/* Social Buttons */}
      <div className="flex flex-col text-black gap-3 mb-4">
        <button className="bg-gray-100 py-3 text-black rounded-full text-sm">
          Continue with Google
        </button>
        <button className="bg-gray-100 py-3 text-black rounded-full text-sm">
          Continue with Apple
        </button>
      </div>

      <div className="text-center text-xs text-gray-400 mb-4">
        OR EMAIL
      </div>

      {/* Email */}
      <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        placeholder="name@domain.com"
        className="w-full bg-gray-100 px-4 py-3 text-black rounded-full text-sm outline-none mb-3"
      />

      {/* Password */}
      <input
        type="password"
        name="password"
        placeholder="••••••••"
        className="w-full bg-gray-100 px-4 py-3 text-black rounded-full text-sm outline-none mb-4"
      />

      {/* Button */}
      <button type="submit" className="w-full bg-teal-700 text-white py-3 rounded-full font-semibold">
        SIGN IN TO ACCOUNT
      </button>

      </form>

      {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}

      {/* Footer */}
      <p className="text-xs text-gray-500 text-center mt-4">
        New to LUXE_STAY?{" "}
        <Link href={'/auth/register'}>
        <span className="text-teal-600 cursor-pointer">
          Create Account
        </span>
        </Link>
      </p>
    </div>
  );
}