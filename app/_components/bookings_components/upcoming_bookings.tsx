import Image from "next/image";
import { cookies } from "next/headers";
import Booking from "@/app/models/booking";
import { connectDB } from "@/app/lib/db";
import { verifyAccessToken } from "@/app/lib/auth";
import Cancel_button from "./cancel_button";
import ErrorFallback from "../error_fallback";
import EmptyState from "../empty_state";


export default async function UpcomingBookings() {

  let bookings: any[] = [];
  let authError = false;
  let fetchError = false;

  try {
    await connectDB();
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (!token) {
      authError = true;
    } else {
      const data: any = verifyAccessToken(token);
      if (!data?.userId) {
        authError = true;
      } else {
        bookings = await Booking.find({
          userId: data.userId,
          status: "booked",
        }).sort({ createdAt: -1 });
      }
    }
  } catch (error) {
    console.error("Failed to load upcoming bookings:", error);
    fetchError = true;
  }

  if (authError) {
    return (
      <section className="px-6 md:px-12 py-6 bg-[#f5f5f5]">
        <h3 className="font-semibold text-black text-lg mb-4">Upcoming Bookings</h3>
        <ErrorFallback
          title="Sign In Required"
          message="Please sign in to view your upcoming bookings."
          compact
        />
      </section>
    );
  }

  if (fetchError) {
    return (
      <section className="px-6 md:px-12 py-6 bg-[#f5f5f5]">
        <h3 className="font-semibold text-black text-lg mb-4">Upcoming Bookings</h3>
        <ErrorFallback
          title="Unable to Load Bookings"
          message="Something went wrong while fetching your bookings. Please refresh the page to try again."
          compact
        />
      </section>
    );
  }

  return (
    <section className="px-6 md:px-12 py-6 bg-[#f5f5f5]">
      
      <div className="flex justify-between mb-4">
        <h3 className="font-semibold text-black text-lg">Upcoming Bookings</h3>
        <span className="text-sm text-teal-600 cursor-pointer">
          View Calendar
        </span>
      </div>

      {bookings.length === 0 ? (
        <EmptyState
          title="No Upcoming Bookings"
          message="You don't have any active bookings right now. Explore hotels to plan your next stay!"
          compact
        />
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map((b, i) => (
            <div key={i} className="flex bg-white rounded-3xl overflow-hidden">
              
              <div className="w-40 h-32 flex-shrink-0">
                <Image
                  src={b.hotelImage}
                  alt={b.hotelName}
                  width={150}
                  height={100}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="flex-1 p-4 flex justify-between items-center">
                
                <div>
                  <h4 className="font-semibold text-black">{b.hotelName}</h4>
                    <p className="text-xs text-black">{b.hotelLocation}</p>
                

                  <div className="flex gap-6 text-xs text-black mt-2">
                    <p className="text-xs text-black">Price: ${b.totalPrice}</p>
                    <span>Rating: {b.hotelRating}</span>
                    <span>Check In: {b.checkInDate}</span>
                    <span>Check Out: {b.checkOutDate}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Cancel_button bookingId={b._id}/>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}