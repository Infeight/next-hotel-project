import React from 'react';
import RegisterCard from '@/app/_components/auth_components/register_user_component';
import Link from 'next/link';

export default function AuthHero() {


  return (
    <div className='flex bg-[#f5f5f5] justify-center items-center my-auto gap-12 flex-col md:flex-row px-6 md:px-12 py-12 h-screen'>
    <div className="flex flex-col justify-center h-full px-8 md:px-16">
      
      {/* Logo */}
      <Link href={"/"}>
      <h1 className="text-xl font-bold text-gray-900 mb-6">
        LUXE_STAY
      </h1>
      </Link>

      <p className="text-xs tracking-[0.2em] text-teal-600 font-semibold mb-4">
        THE ETHEREAL CONCIERGE
      </p>

      {/* Heading */}
      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
        Step into Your <br />
        <span className="text-teal-700">Next Sanctuary.</span>
      </h2>

      {/* Description */}
      <p className="text-gray-500 mt-4 max-w-md">
        Access an exclusive gallery of travel experiences curated for the modern wanderer. Your five-star journey begins here.
      </p>

      {/* Users */}
      <div className="flex items-center mt-6 gap-3">
        <div className="flex -space-x-2">
          <img src="/h1.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
          <img src="/hero.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
          <img src="/ginger.jpg" className="w-8 h-8 rounded-full border-2 border-white" />
        </div>
        <p className="text-xs text-gray-500">
          Joined by 24,000+ luxury travelers this month.
        </p>
      </div>

    </div>

     <RegisterCard/>

    </div>
  );
}