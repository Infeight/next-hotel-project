import { MapPin, Star } from "lucide-react";

export default function HotelInfo({hotelData}:{hotelData?:any}) {
  return (
    <div className="mt-6 text-black">
      
      <p className="text-xs tracking-widest text-teal-600 font-semibold">
        {hotelData?.ratingDetails || "5-Star Hotel"}
      </p>

      <h1 className="text-3xl font-bold mt-2">
        {hotelData?.title || "The Azure Sanctuary Resort"}
      </h1>

      <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
        <span className="flex items-center gap-1">
          <MapPin size={14} /> {hotelData?.location?.address || "Amalfi coast, Italy"}
        </span>
        <span className="flex items-center gap-1">
          <Star size={14} className="text-yellow-500" /> {hotelData?.rating || "4.9"} ({hotelData?.numberReviews || "1,240"} Reviews)
        </span>
      </div>

      {/* Amenities */}
      <div className="flex gap-6 mt-6 text-xs text-gray-600 flex-wrap">
        {hotelData?.amenitiesScreen?.map((a: any) => (
          <div key={a?.id} className="bg-gray-100 px-4 py-2 rounded-full">
            <span className="bg-teal-600 text-white font-semibold px-2 py-1 rounded-2xl mb-2">{a?.title}</span>
             <div className="flex flex-col mt-2 gap-1">
                {a?.content?.map((item: string) => (
                  <span className="text-gray-600 " key={item}>
                    {item}
                  </span>
                ))}
             </div>

          </div>

        

        ))}
      </div>
    </div>
  );
}