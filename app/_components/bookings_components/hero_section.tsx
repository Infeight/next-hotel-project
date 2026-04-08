"use client";

import { Calendar, Star } from "lucide-react";

export default function DashboardHeader() {
  return (
    <section className="px-6 md:px-12 py-8 bg-[#f5f5f5]">
      
      <p className="text-xs tracking-[0.2em] text-teal-600 font-semibold">
        PERSONAL DASHBOARD
      </p>

      <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">
        Your Sanctuary.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Trips */}
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <Calendar className="text-teal-600 mb-2" size={20} />
          <h3 className="text-2xl text-teal-600 font-bold">12</h3>
          <p className="text-gray-500 text-sm">TOTAL TRIPS</p>
        </div>

        {/* Points */}
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <Star className="text-lime-500 mb-2" size={20} />
          <h3 className="text-2xl font-bold text-lime-500">4,500</h3>
          <p className="text-gray-500 text-sm">REWARD PTS</p>
        </div>

        {/* Banner */}
       <div className="relative bg-teal-800 text-white p-6 rounded-3xl overflow-hidden 
                bg-[url('/hero.avif')] bg-cover bg-center">

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Content */}
  <div className="relative z-10">
    <h3 className="font-semibold">Platinum Status</h3>
    <p className="text-sm text-gray-200 mt-1">
      You're 500 points away from a complimentary weekend stay.
    </p>
    <button className="text-xs mt-3 underline">
      Learn More
    </button>
  </div>

</div>

      </div>
    </section>
  );
}