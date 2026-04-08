"use client";

import { useState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { number } from "zod";

export default function FilterSidebar({searchParams}:any) {
   const router = useRouter();
  const [price, setPrice] = useState([200, 1500]);
  const [selectedAmenity, setSelectedAmenity] = useState("Spa & Wellness");
  const [rating, setRating] = useState("4.5+");

  useEffect(()=>{
    const debounceTimer = setTimeout(()=>{
      async function updateQueryParams(){
        const queryParams = new URLSearchParams({
          city: searchParams?.city || "New Delhi",
          checkIn: searchParams?.checkIn || "2026-12-01",
          checkOut: searchParams?.checkOut || "2026-12-10",
          priceMin: price[0].toString(),
          priceMax: price[1].toString(),
          amenity: selectedAmenity,
          rating:rating
        })

         router.push(`/hotels?${queryParams.toString()}`);
       }

        updateQueryParams();
    }, 1000); // Wait 1000ms after user stops dragging

    return () => clearTimeout(debounceTimer);
  },[price,selectedAmenity,rating,searchParams,router])

  const amenities = [
    "Infinity Pool",
    "Spa & Wellness",
    "Private Beach",
    "Michelin Star Dining",
  ];

  const ratings = ["4.5+", "4.0+", "3.5+"];

  return (
    <aside className="w-full text-black md:w-100 p-5 bg-[#f5f5f5] min-h-screen flex flex-col justify-between">
      
      <div>
        {/* SORT BY */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-2">Sort By</p>
          <select className="w-full p-3 rounded-xl bg-white text-sm outline-none">
            <option>Most Popular</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {/* PRICE RANGE */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Price Range
          </p>

          <input
            type="range"
            min={200}
            max={1500}
            value={price[0]}
            onChange={(e) => setPrice([+e.target.value, price[1]])}

            className="w-full accent-teal-600"
          />

          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>${price[0]} / NIGHT</span>
            <span>${price[1]} / NIGHT</span>
          </div>
        </div>

        {/* AMENITIES */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Amenities
          </p>

          <div className="flex flex-col gap-3">
            {amenities.map((item) => (
              <label key={item} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="amenity"
                  checked={selectedAmenity === item}
                  onChange={() => setSelectedAmenity(item)}
                  className="accent-teal-600"
                />
                <span className="text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* GUEST RATING */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Guest Rating
          </p>

          <div className="flex gap-2">
            {ratings.map((r) => (
              <button
                key={r}
                onClick={() => setRating(r)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                  rating === r
                    ? "bg-lime-400 text-black"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

         <div className="bg-teal-800 text-white p-5 rounded-3xl relative overflow-hidden">
        <h3 className="text-lg font-semibold mb-2">Luxe Rewards</h3>
        <p className="text-sm text-gray-200 mb-4">
          Join our circle of elite travelers and unlock 15% off your next booking.
        </p>

        <button className="w-full bg-lime-400 text-black font-semibold py-2 rounded-full">
          Join Now
        </button>

      </div>
      </div>

      {/* PROMO CARD */}
     
    </aside>
  );
}