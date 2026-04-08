"use client";

import { Bell } from "lucide-react";

export default function AlertCard() {
  return (
    <div className="bg-black text-white rounded-3xl p-6 flex flex-col justify-center h-full">
      
      <div className="text-lime-400 mb-4">
        <Bell size={28} />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        Missing out?
      </h3>

      <p className="text-gray-400 text-sm mb-6">
        Get notified the second a premium cancellation drops.
      </p>

      <input
        type="email"
        placeholder="Email address"
        className="bg-gray-800 text-sm px-4 py-3 rounded-full outline-none mb-4"
      />

      <button className="bg-lime-400 text-black py-3 rounded-full font-semibold">
        Alert Me
      </button>
    </div>
  );
}