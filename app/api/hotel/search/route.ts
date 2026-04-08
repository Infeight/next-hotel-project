import { NextResponse } from "next/server";
import { getHotels} from "@/app/services/hotels.service";

export async function GET (req:Request){
    try{
         const { searchParams } = new URL(req.url);

    const city = searchParams.get("city");
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    const priceMinRaw = searchParams.get("priceMin");
    const priceMaxRaw = searchParams.get("priceMax");
    const priceMin = priceMinRaw ? Number(priceMinRaw) : null;
    const priceMax = priceMaxRaw ? Number(priceMaxRaw) : null;
    const amenity = searchParams.get("amenity") || null;
    const rating = searchParams.get("rating") || null;

    if (!city) {
      return NextResponse.json({ error: "City required" }, { status: 400 });
    }

    const hotels = await getHotels({ city, checkInDate: checkIn, checkOutDate: checkOut, priceMin, priceMax, amenity, rating });

    return NextResponse.json({ hotels });

  } 
  catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
   
}
