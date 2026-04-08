"use client"
import React from "react";
import { useState,useEffect } from "react";
import { useBookingStore } from "@/app/store/useBookingStore";

export default function BookingCard({price, checkInDate, checkOutDate, guests, hotelId, hotelName}:{price?:number, checkInDate?:string, checkOutDate?:string, guests?:{adults:number, children:number}, hotelId?:string, hotelName?:string} ) {
 
   const[user,setUser] = useState<any>(null);
   const[error,setError] = useState<any>("");
   const[success,setSuccess] = useState<any>("");
   const hotelFromZustand = useBookingStore((state) => state.selectedHotel);
  
    useEffect(()=>{
      async function fetchUser(){
        const res = await fetch("/api/user/me", { credentials: "include" });
  
        if(res.ok){
          const data = await res.json();
           console.log(data.user);
          setUser(data.user);
        } else {
          setUser(null);
          console.debug("/api/user/me returned", res.status, await res.text());
        }
      }
     
      fetchUser();
    }, []);

    useEffect(()=>{
      setTimeout(()=>{
         setError("");
         setSuccess("");
      },2000)
    },[error,success])

  const handleBooking = async() =>{
      if (!user) {
        setError('Please log in to book a hotel.');
        return;
      }
      try{
        const res = await fetch('/api/hotel/book',{
        method: "POST",
        headers:{
          'Content-Type': 'application/json'
        },
        credentials: "include",
        body: JSON.stringify({
          userId:user._id,
            hotelId: hotelId,
            checkInDate: checkInDate,
            checkOutDate: checkOutDate,
            totalPrice: totalWithFees,
            hotelName:hotelName || "Hotel",
            hotelImage: hotelFromZustand?.cardPhotos?.[0]?.sizes?.urlTemplate.split('?')[0] || "",
            hotelLocation: hotelFromZustand?.secondaryInfo,
            hotelRating: hotelFromZustand?.bubbleRating?.rating,
            price: parseFloat((hotelFromZustand.priceForDisplay ?? 0).toString().replace(/[^0-9.-]+/g,""))  || 0
        })
       })

       const data = await res.json();

       if(!res.ok){
        setError(data.error || 'Something went wrong please try again.')
        throw new Error(data.error || 'Something went wrong please try again.')
       }
       else{
         setSuccess('Hotel room was booked successfully, Payment can be done after check-in.')
       }
      }

       catch(err: any){
           console.error('Booking error:', err);
       }
  }

// Calculation for number of night and total price    
const priceNum = parseFloat((price ?? 0).toString().replace(/[^0-9.-]+/g,"")); 

const start = new Date(checkInDate!);
const end = new Date(checkOutDate!);

const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
const endUTC = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());

const nights = Math.max(1, Math.ceil((endUTC - startUTC) / (1000 * 60 * 60 * 24)));

const total = priceNum * nights;
const totalWithFees = total + 240 + 120; // Adding service fee and taxes
  
    return (
    <div className="bg-white text-black position-sticky top-0 h-fit rounded-3xl p-6 shadow-md sticky top-24">
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{price} <span className="text-sm text-gray-500">/night</span></h2>
        <span className="bg-lime-400 text-xs px-3 py-1 rounded-full">POPULAR</span>
      </div>

      {/* Dates */}
      <div className="bg-gray-100 p-4 rounded-2xl mb-3 text-sm">
        {checkInDate} → {checkOutDate}
      </div>

      {/* Guests */}
      <div className="bg-gray-100 p-4 rounded-2xl mb-4 text-sm">
        {guests?.adults || 1} Adults, {guests?.children || 0} Child
      </div>

      {/* Pricing */}
      <div className="text-sm text-gray-600 space-y-2 mb-4">
       <div className="flex justify-between">
  <span>
    ${priceNum} × {nights} nights
  </span>
  <span>
    ${total.toLocaleString()}
  </span>
</div>
        <div className="flex justify-between">
          <span>Service fee</span>
          <span>$240</span>
        </div>
        <div className="flex justify-between">
          <span>Taxes</span>
          <span>$120</span>
        </div>
      </div>

      <div className="flex justify-between font-semibold mb-4">
        <span>Total</span>
        <span>${totalWithFees.toLocaleString()}</span>
      </div>

      <button
      onClick={()=> handleBooking()}
      className="w-full bg-lime-400 py-3 rounded-full font-semibold">
        BOOK NOW
      </button>

      <p className="text-xs text-gray-400 text-center mt-2">
        No payment required until check-in
      </p>

      {error && 
         <div className="text-sm text-red-500 text-center">{error}</div>
      }
      {
        success && 
         <div className="text-sm text-green-500 text-center">{success}</div>
      }
    </div>
  );
}