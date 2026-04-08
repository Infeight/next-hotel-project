"use client";

import { Heart, MapPin, Star, ArrowRight, Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/app/store/useBookingStore";
import { useEffect, useState } from "react";

export default function HotelCard({ hotel, checkInDate, checkOutDate }: { hotel: any; checkInDate?: string; checkOutDate?: string }) {

  const router = useRouter();
  const [wishlisted, setWishlisted] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);

   const setSelectedHotel = useBookingStore(
    (state) => state.setSelectedHotel
  );


  const handleCardClick = () => {
    setLoadingDetails(true);
    const queryParams = new URLSearchParams({
      hotelId: hotel?.id || "",
      price: hotel.priceForDisplay || `${Math.floor(Math.random() * 300) + 50}`,
      checkInDate: checkInDate || "2026-12-01",
      checkOutDate: checkOutDate || "2026-12-10",
      hotelName: hotel.title || ""
    })

     setSelectedHotel(hotel); 

    router.push(`/hotel_details?${queryParams.toString()}`);
  }

  const currentHotelId = hotel?.id || hotel?.hotelId;

  useEffect(() => {
    async function loadWishlist() {
      try {
        const res = await fetch("/api/hotel/wishlist", {
          method: "GET",
          credentials: "same-origin",
        });

        if (!res.ok) {
          setWishlisted(false);
          return;
        }

        const data = await res.json();
        const wishlistItems = data?.wishlist || [];
        const matched = wishlistItems.some((item: any) => item.hotelId === currentHotelId);
        setWishlisted(matched);
      } catch (error) {
        console.error("Error loading wishlist:", error);
        setWishlisted(false);
      } finally {
        setLoadingWishlist(false);
      }
    }

    if (currentHotelId) {
      loadWishlist();
    } else {
      setLoadingWishlist(false);
    }
  }, [currentHotelId]);

  const handleWishList = async () => {
    if (wishlisted) {
      return;
    }

    try {
      const userRes = await fetch("/api/user/me", { credentials: "include" });
      if (!userRes.ok) {
        console.debug("/api/user/me returned", userRes.status, await userRes.text());
        return;
      }

      const data = await userRes.json();
      const body = {
        userId: data?.user?._id,
        hotelId: currentHotelId,
        hotelName: hotel.title || "",
        hotelImage: hotel?.cardPhotos?.[0]?.sizes?.urlTemplate.split("?")[0] || "",
        hotelLocation: hotel?.secondaryInfo,
        hotelRating: hotel?.bubbleRating?.rating,
        price: parseFloat((hotel.priceForDisplay ?? 400).toString().replace(/[^0-9.-]+/g, "")) || 400,
      };

      const wishListRes = await fetch("/api/hotel/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(body),
      });

      if (!wishListRes.ok) {
        throw new Error("Something went wrong on wishlist.");
      }

      setWishlisted(true);
    } catch (error) {
      console.error(error);
    }
  }
   

  return (
    <div className="bg-white text-black rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition w-full">
      
      {/* IMAGE */}
      <div className="relative h-52 w-full">
    
        <Image
        src={hotel?.cardPhotos?.[0]?.sizes?.urlTemplate.split('?')[0] || "/h1.jpg"} // Third-party URL
        alt={hotel.title}
        fill 
        className="object-cover rounded-lg"
        sizes="(max-width: 768px) 100vw, 33vw"
  
      />

        {/* Tag */}
        {hotel.primaryInfo && (
          <span className="absolute top-3 left-3 bg-lime-400 text-black text-xs px-3 py-1 rounded-full font-semibold">
            {hotel.primaryInfo}
          </span>
        )}

        {/* Heart */}
        <button
          onClick={handleWishList}
          className={`absolute top-3 right-3 p-2 rounded-full transition ${wishlisted ? "bg-red-100 text-red-500" : "bg-white/70 text-black"}`}>
          <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        
        {/* Title + Rating */}
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">
            {hotel.title}
          </h3>

          <div className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded-full">
            <Star size={12} className="text-teal-600" />
            {hotel?.bubbleRating?.rating}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-500 text-xs mt-1">
          <MapPin size={12} className="mr-1" />
          {hotel?.secondaryInfo}
        </div>

        {/* Price + Button */}
        <div className="flex justify-between items-center mt-4">
          <div>
            <p className="text-xs text-gray-400">FROM</p>
            <p id="hotelPricePerNight" className="text-teal-700 font-bold text-lg">
              {hotel.priceForDisplay || `$${400}`}
              <span className="text-xs text-gray-500 font-normal">
                /night
              </span>
            </p>
          </div>

          <button
          onClick={()=>{handleCardClick()}}
          disabled={loadingDetails}
          className={`w-10 h-10 flex items-center justify-center rounded-full transition ${loadingDetails ? 'bg-teal-600 text-white cursor-not-allowed' : 'bg-gray-100 hover:bg-teal-600 hover:text-white'}`}>
            {loadingDetails ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}