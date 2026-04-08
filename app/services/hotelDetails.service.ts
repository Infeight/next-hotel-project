import { redis } from "../lib/redis";

interface inputData{
    hotelId:string,
    checkInDate:string,
    checkOutDate:string
}

export const getHotelDetails = async(inputData:inputData)=>{

    const { hotelId, checkInDate, checkOutDate } = inputData;
    const cacheKey = `hotelDetails:${hotelId}:${checkInDate}:${checkOutDate}`;

    const cachedData = await redis.get(cacheKey);

    if(cachedData){
        return JSON.parse(cachedData);
    }

    const res = await fetch(`https://tripadvisor16.p.rapidapi.com/api/v1/hotels/getHotelDetails?id=${hotelId}&checkIn=${checkInDate}&checkOut=${checkOutDate}`,{
        method:'GET',
        headers:{
        'x-rapidapi-key': process.env.RapidAPI_Key!,
		'x-rapidapi-host': 'tripadvisor16.p.rapidapi.com',
		'Content-Type': 'application/json'
        }
    }) 
    
    if(!res.ok){
        throw new Error("Failed to fetch hotel details")
    }

    const data = await res.json();

    await redis.set(cacheKey,JSON.stringify(data), 'EX', 3600);

    return data;
}