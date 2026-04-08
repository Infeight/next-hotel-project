import Image from "next/image";
import EmptyState from "../empty_state";

interface reviewContent {
   title?:string, text?:string, bubbleRatingText?:string, publishedDate?:string, userProfile?:any, photos?:[any]
}

export default function ReviewsSection({reviewsContent}:{reviewsContent?:reviewContent[]}) {
  return (
    <div className="mt-10 text-black">
      
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Guest Impressions</h3>
        <button className="text-sm border px-3 py-1 rounded-full">
          Write a Review
        </button>
      </div>

      {!reviewsContent || reviewsContent.length === 0 ? (
        <EmptyState
          title="No Reviews Yet"
          message="Be the first to share your experience at this property."
          compact
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          
          {reviewsContent.map((review:reviewContent, i: number) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm">
              <div className="flex items-center gap-3">
                  <div className="text-black font-semibold text-[22px]">{review?.title || ""}</div>
              </div>
              <p className="text-sm text-gray-600">{review.text}</p>

             <div className="flex flex-col mt-2 font-semibold">
               <p className="text-sm text-gray-600">{review.bubbleRatingText}</p>
              <p className="text-sm text-gray-600">{review.publishedDate}</p>
             </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}