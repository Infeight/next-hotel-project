import User from "../models/user";
import Booking from "../models/booking";
import mongoose from "mongoose";
import Inventory from "../models/inventory";
import { acquireLock, releaseLock } from "../utils/lock";
import { getDatesBetween } from "../utils/dates";
import { redis } from "../lib/redis";

interface BookingDetails {
  userId: mongoose.Schema.Types.ObjectId;
  hotelId: string;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  hotelName:string,
   hotelImage: string,
            hotelLocation: string,
            hotelRating: string,
            price: number
}

export async function createBooking(details: BookingDetails) {
  const { userId, hotelId, checkInDate, checkOutDate, totalPrice, hotelName, hotelImage,hotelLocation,hotelRating,price } = details;

  if (!userId || !hotelId || !checkInDate || !checkOutDate || !totalPrice) {
    throw new Error("Missing required booking details");
  }

  

  const lockKey = `lock:hotel:${hotelId}:${checkInDate}:${checkOutDate}`;
  const lockAcquired = await acquireLock(lockKey);

  if (!lockAcquired) {
    throw new Error(
      "The hotel is currently blocked for selected dates. Try again in a few minutes.",
    );
  }

  try {
    const datesToBook = getDatesBetween(checkInDate, checkOutDate);

    for (const date of datesToBook) {
      let inventoryData = await Inventory.findOne({ hotelId, date });

      if (!inventoryData) {
        inventoryData = await Inventory.create({
          hotelId,
          date,
          totalRooms: 25,
          availableRooms: 25,
        });
      }
      if (inventoryData.availableRooms <= 0) {
        throw new Error(`No rooms available for date: ${date}`);
      }
    }

    for (const date of datesToBook) {
      await Inventory.findOneAndUpdate(
        { hotelId, date },
        { $inc: { availableRooms: -1 } },
      );
    }

    const booking = await Booking.create({
      hotelId,
      userId,
      checkInDate,
      checkOutDate,
      totalPrice,
      hotelName,
      hotelImage,
      hotelLocation,
      hotelRating,
      price
    });

    return booking;
  } catch (error: any) {
    console.error("Booking creation error:", error);
    throw new Error(error.message || "Failed to create booking");
  } finally {
    await releaseLock(lockKey);
  }
}



export async function cancelBooking({bookingId}:{bookingId:string}) {
  const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new Error("No booking found");
  }

  booking.status = "cancelled";

  await booking.save();

  const dates = getDatesBetween(booking.checkInDate, booking.checkOutDate);

  for (let date of dates) {
    await Inventory.updateOne(
      { hotelId: booking.hotelId, date },
      { $inc: { availableRooms: 1 } },
    );
  }
 
//   setting hotdeals
const key = `hotdeal:${booking.hotelId}:${booking.checkIn}:${booking.checkOut}`;
 await redis.set(
  key,
  JSON.stringify({
   hotelId: booking.hotelId,
   hotelname: booking.hotelName,
   checkIn: booking.checkIn,
   checkOut: booking.checkOut,
   hotelImage: booking.hotelImage,
   hotelRating: booking.hotelRating,
   hotelLocation: booking.hotelLocation,
   price:booking.price,
    discount: 20,
  }),
  "EX",
  86400
);

// 🔥 ADD TO INDEX
await redis.sadd("hotdeals:index", key);

  return booking;
}
