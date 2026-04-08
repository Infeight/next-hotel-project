import { redis } from "../lib/redis";

interface inputData {
    city:string | null,
    checkInDate:string | null,
    checkOutDate:string | null,
    priceMin:number | null,
    priceMax:number | null,
    amenity:string | null,
    rating:string | null

}


export const getHotels = async(inputData:inputData) =>{
    const {city,checkInDate, checkOutDate, priceMin, priceMax, amenity, rating} = inputData

    const cacheKey = `hotels:${city}:${checkInDate}:${checkOutDate}:${priceMin}:${priceMax}:${amenity}:${rating}`;

    const cachedData = await redis.get(cacheKey);

    if(cachedData){
        return JSON.parse(cachedData);
    }

    const geoIdResponse = await fetch(`https://tripadvisor16.p.rapidapi.com/api/v1/hotels/searchLocation?query=${city}`, {
        headers: {
            'X-RapidAPI-Key': process.env.RapidAPI_Key!,
            'X-RapidAPI-Host': 'tripadvisor16.p.rapidapi.com',
            'Content-Type': 'application/json'

        }
    });

    if (!geoIdResponse.ok) {
        throw new Error("Failed to fetch location data.");
    }

    const geoIdData = await geoIdResponse.json();
    const geoId = geoIdData.data[0]?.geoId; 

    if (!geoId) {
        throw new Error("GeoId not found for the city.");
    }
    
    let url = `https://tripadvisor16.p.rapidapi.com/api/v1/hotels/searchHotels?geoId=${geoId}`;
    if (checkInDate) url += `&checkIn=${checkInDate}`;
    if (checkOutDate) url += `&checkOut=${checkOutDate}`;
    if (priceMin) url += `&priceMin=${priceMin}`;
    if (priceMax) url += `&priceMax=${priceMax}`;
    // if (amenity) url += `&amenity=${amenity}`;
    if (rating) url += `&rating=${rating}`;


    const res = await fetch(url, {
        headers: {
            'X-RapidAPI-Key': process.env.RapidAPI_Key!,
            'X-RapidAPI-Host': 'tripadvisor16.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    });

    if(!res.ok){
        throw new Error("Failed to fetch hotels data.");
    }

    const hotelData = await res.json();
    console.log(hotelData);
    await redis.set(cacheKey,JSON.stringify(hotelData), "EX", 3600);

    return hotelData;
}