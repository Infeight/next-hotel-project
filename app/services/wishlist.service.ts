import User from "../models/user";
import Wishlist from "../models/wishList";
import mongoose from "mongoose";

interface WishlistDetails {
  userId: mongoose.Schema.Types.ObjectId;
  hotelId: string;
  hotelName:string,
   hotelImage: string,
            hotelLocation: string,
            hotelRating: string,
            price: number
}

export async function createWishlist(details: WishlistDetails) {
  const { userId, hotelId, hotelName, hotelImage,hotelLocation,hotelRating,price } = details;

  try {

    const existing = await Wishlist.findOne({userId:userId,hotelId:hotelId});

    if(existing){return;}
   
    const wishlist = await Wishlist.create({
      hotelId,
      userId,
      hotelName,
      hotelImage,
      hotelLocation,
      hotelRating,
      price
    });

    return wishlist;
  } catch (error: any) {
    console.error("Wishlist creation error:", error);
    throw new Error(error.message || "Failed to create Wishlist");
  } 
}