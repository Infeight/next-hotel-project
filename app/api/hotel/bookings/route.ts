import { NextResponse } from "next/server";
import Booking from "@/app/models/booking";


export async function GET(req: Request) {
 
   const res = await fetch("/api/user/me", { credentials: "include" });

   const data = await res.json();
   console.log(data);
   if(data){
    
    const userId = data._id;
    const bookings = await Booking.find({userId:userId}).sort({ createdAt: -1 });
    console.log(bookings)
    return NextResponse.json({ bookings });
   }
    
   else{
    throw new Error ("User details not found to fetch bookings data.")
   }
}
