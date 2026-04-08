"use client";

import Image from "next/image";
import { MapPin, Star, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

interface Deal {
  
   hotelId:string,
   hotelname:string,
   checkIn: string,
   checkOut: string,
    discount: number,
    hotelImage:string,
    hotelLocation:string,
    hotelRating:string,
    price:string
 }

export default function DealGridCard({ deal }: { deal: Deal }) {

  const router = useRouter();

  const handleCardClick = () => {
    const queryParams = new URLSearchParams({
      hotelId: deal?.hotelId || "",
      checkInDate: deal.checkIn || "2026-12-01",
      checkOutDate: deal.checkOut || "2026-12-10",
    })

    router.push(`/hotel_details?${queryParams.toString()}`);
  }

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
      
      {/* IMAGE */}
      <div className="relative h-48">
        <Image
          src={deal.hotelImage || "h1.jpg"}
          alt="Hotel image"
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover"
        />

        {/* TAG */}
        <span className="absolute top-3 left-3 bg-lime-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
         Save {deal.discount}%
        </span>

        {/* TIMER */}
        {/* <div className="absolute bottom-3 left-3 right-3 bg-black/50 backdrop-blur px-3 py-2 rounded-full flex justify-between text-xs text-white">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            EXPIRES IN
          </span>
          <span className="text-lime-400 font-semibold">
            {deal.time}
          </span>
        </div> */}
      </div>

      {/* CONTENT */}
      <div className="p-4">
        
        {/* Title + Rating */}
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">
            {deal.hotelname}
          </h3>
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-900">
              {deal.hotelRating}
            </span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mt-2 text-gray-600">
          <MapPin size={14} className="text-teal-700" />
          <p className="text-xs text-gray-600">
            {deal.hotelLocation}
          </p>
        </div>

        {/* Price + CTA */}
        <div className="flex justify-between items-center mt-4">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-lg font-bold text-gray-900">
              ${deal.price}
            </p>
          </div>
          
          <button onClick={()=>{handleCardClick()}} className="bg-teal-700 text-white px-4 py-2 rounded-full text-sm hover:bg-teal-800 transition">
            Claim Deal
          </button>
        </div>
      </div>
    </div>
  );
}