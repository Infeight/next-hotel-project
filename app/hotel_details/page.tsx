import Gallery from "../_components/hotel_details_components/gallery";
import HotelInfo from "../_components/hotel_details_components/hotel_info";
import BookingCard from "../_components/hotel_details_components/booking_card";
import ReviewsSection from "../_components/hotel_details_components/review_section";
import { getHotelDetails } from "../services/hotelDetails.service";
import Navbar from "../_components/navbar";
import Footer from "../_components/footer";
import ErrorFallback from "../_components/error_fallback";

export default async function HotelPage({searchParams}:any) {

    const params = await searchParams;

    let hotelDetails: any = null;
    let fetchError = false;

    try {
      const res = await getHotelDetails({ hotelId: params.hotelId, checkInDate: params.checkInDate, checkOutDate: params.checkOutDate });
      hotelDetails = res?.data || null;
    } catch (error) {
      console.error("Failed to load hotel details:", error);
      fetchError = true;
    }

  if (fetchError || !hotelDetails) {
    return (
      <>
        <Navbar />
        <div className="px-6 md:px-12 py-16 bg-[#f5f5f5] min-h-[60vh] flex items-center justify-center">
          <ErrorFallback
            title="Unable to Load Hotel Details"
            message="We couldn't fetch the details for this hotel. The service may be temporarily unavailable. Please go back and try again."
          />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
     <Navbar />
    <div className="px-6 md:px-12 py-8 bg-[#f5f5f5]">
       
      
      <Gallery photos={hotelDetails?.photos} />

      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        
        {/* LEFT */}
        <div className="lg:col-span-2">
          <HotelInfo hotelData={hotelDetails} />
          <ReviewsSection reviewsContent={hotelDetails?.reviews?.content}/>
        </div>

        {/* RIGHT */}
        <BookingCard price={params.price} checkInDate={params.checkInDate} checkOutDate={params.checkOutDate} hotelId={params.hotelId} hotelName={params.hotelName}/>

      </div>

       
    </div>
     <Footer />
    </>
  );
}