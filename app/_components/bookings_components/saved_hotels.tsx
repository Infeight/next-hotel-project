import Image from "next/image";
import { Heart } from "lucide-react";
import { cookies } from "next/headers";
import { connectDB } from "@/app/lib/db";
import Wishlist from "@/app/models/wishList";
import { verifyAccessToken } from "@/app/lib/auth";
import ErrorFallback from "../error_fallback";
import EmptyState from "../empty_state";

export default async function SavedHotels() {
  let wishlistItems: any[] = [];
  let noUser = false;
  let fetchError = false;

  try {
    await connectDB();
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    if (!token) {
      noUser = true;
    } else {
      const decoded: any = verifyAccessToken(token);
      if (decoded?.userId) {
        wishlistItems = await Wishlist.find({ userId: decoded.userId }).sort({ createdAt: -1 });
      } else {
        noUser = true;
      }
    }
  } catch (error) {
    console.error("Failed to load saved hotels:", error);
    fetchError = true;
  }

  return (
    <div className="w-fit max-w-[70%] flex flex-col">
      <h3 className="font-semibold text-black mb-4">Wishlisted Hotels</h3>

      {fetchError ? (
        <ErrorFallback
          title="Unable to Load Wishlist"
          message="Something went wrong while fetching your saved hotels. Please refresh the page."
          compact
        />
      ) : noUser ? (
        <ErrorFallback
          title="Sign In Required"
          message="Sign in to see your saved hotels."
          compact
        />
      ) : wishlistItems.length === 0 ? (
        <EmptyState
          title="No Saved Hotels"
          message="Add hotels to your wishlist to see them here."
          compact
        />
      ) : (
        <div className="flex gap-4 flex-wrap pb-2">
          {wishlistItems.map((hotel, i) => (
            <div key={hotel._id ?? i} className="w-40 shrink-0 bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="relative h-32 w-full">
                <Image
                  src={hotel.hotelImage || "/h1.jpg"}
                  alt={hotel.hotelName}
                  width={160}
                  height={120}
                  className="rounded-2xl object-cover w-full h-full"
                />
              </div>

              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-black">
                      {hotel.hotelName}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {hotel.hotelLocation}
                    </p>
                  </div>
                  <Heart size={14} className="text-red-500" fill="currentColor" />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-teal-600 font-semibold text-sm">
                    ${hotel.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}