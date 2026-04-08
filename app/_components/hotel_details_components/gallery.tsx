import Image from "next/image";
import EmptyState from "../empty_state";

export default function Gallery({photos}:{photos?:{maxHeight:number, maxWidth:number, urlTemplate:string}[]}) {

  if (!photos || photos.length == 0) {
    return (
      <EmptyState
        title="No Photos Available"
        message="Photos for this property are not available at the moment."
        compact
      />
    );
  }

  return (
    <div className="grid text-black grid-cols-2 md:grid-cols-4 gap-4">
      
      {/* Large Image */}
      <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden">
        <Image src={decodeURIComponent(photos[0]?.urlTemplate?.split('?')[0] || "") || "/h1.jpg"} alt="" fill className="object-cover" />
        <span className="absolute bottom-3 left-3 bg-white/80 px-3 py-1 rounded-full text-xs">
          Main Wing Gallery
        </span>
      </div>

      {/* Small images */}
      {photos.slice(1, 5).map((photo, i) => (
        <div key={i} className="relative rounded-3xl overflow-hidden h-40">
          <Image src={decodeURIComponent(photo?.urlTemplate?.split('?')[0] || "") || "/h1.jpg"} alt="" fill className="object-cover" />
        </div>
      ))}

    </div>
  );
}