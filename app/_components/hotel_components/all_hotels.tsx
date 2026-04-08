import { Key } from "react";
import HotelCard from "./hotel_card";
import { getHotels } from "@/app/services/hotels.service";
import ErrorFallback from "../error_fallback";
import EmptyState from "../empty_state";


export default async function HotelGrid({searchParams}:any) {
 
   const city = searchParams?.city || "New Delhi";
   const checkIn = searchParams?.checkIn || "2026-12-01";
   const checkOut = searchParams?.checkOut || "2026-12-10";
   const priceMin = searchParams?.priceMin || null;
   const priceMax = searchParams?.priceMax || null;
   const amenity = searchParams?.amenity || null;
   const rating = searchParams?.rating || null;



   let hotels: any[] = [];
   let fetchError = false;

   try {
     const res = await getHotels({ city, checkInDate:checkIn, checkOutDate:checkOut, priceMin, priceMax, amenity, rating });
     hotels = Array.isArray(res)
       ? res
       : Array.isArray(res?.data)
       ? res.data
       : Array.isArray(res?.data?.data)
       ? res.data.data
       : Array.isArray(res?.hotels)
       ? res.hotels
       : [];
   } catch (error) {
     console.error("Failed to load hotels:", error);
     fetchError = true;
   }
 
  return (
    <div className="p-6 bg-[#f5f5f5] w-full">
      {fetchError ? (
        <ErrorFallback
          title="Unable to Load Hotels"
          message="We couldn't fetch hotels at this time. The service may be temporarily unavailable. Please try again later."
        />
      ) : hotels.length === 0 ? (
        <EmptyState
          title="No Hotels Found"
          message="Try changing the city or relaxing your filters to see more results."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 overflow-y-auto no-scrollbar" style={{ maxHeight: "100vh" }}>
          {hotels.map((hotel: any, i: Key | null | undefined) => (
            <HotelCard key={i} hotel={hotel} checkInDate={checkIn} checkOutDate={checkOut} />
          ))}
        </div>
      )}
    </div>
  );
}