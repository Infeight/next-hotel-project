import Image from "next/image";

const deals = [
  {
    title: "Taj Lake Palace",
    location: "Udaipur, Rajasthan",
    price: 520,
    rating: 4.9,
    image: "/hotelfallback.webp",
    tag: "LUXURY",
  },
  {
    title: "The Leela Palace",
    location: "New Delhi",
    price: 350,
    rating: 4.8,
    image: "/hotelfallback.webp",
    tag: "BEST VALUE",
  },
  {
    title: "Evolve Back Resort",
    location: "Coorg, Karnataka",
    price: 280,
    rating: 4.7,
    image: "/hotelfallback.webp",
    tag: "NATURE",
  },
  {
    title: "The Oberoi Udaivilas",
    location: "Udaipur, Rajasthan",
    price: 600,
    rating: 5.0,
    image: "/hotelfallback.webp",
    tag: "PREMIUM",
  },
  {
    title: "Wildflower Hall",
    location: "Shimla, Himachal Pradesh",
    price: 420,
    rating: 4.8,
    image: "/hotelfallback.webp",
    tag: "MOUNTAIN",
  },
  {
    title: "CGH Earth Marari Beach",
    location: "Alleppey, Kerala",
    price: 220,
    rating: 4.6,
    image: "/hotelfallback.webp",
    tag: "BEACH",
  },
];

export default function BestDeals() {
  return (
    <section className="px-6 md:px-12 py-10 bg-[#f5f5f5]">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Best Deals.
        </h2>

        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full bg-gray-200">‹</button>
          <button className="w-8 h-8 rounded-full bg-gray-200">›</button>
        </div>
      </div>

      {/* SCROLL */}
      <div className="flex gap-6 overflow-x-auto no-scrollbar">
        {deals.map((deal, i) => (
          <div
            key={i}
            className="min-w-[220px] bg-white rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="relative h-36">
              <Image
                src={deal.image}
                alt={deal.title}
                fill
                sizes="220px"
                className="object-cover"
              />

              <span className="absolute top-2 left-2 bg-teal-600 text-white text-[10px] px-2 py-1 rounded-full">
                {deal.tag}
              </span>
            </div>

            <div className="p-3">
              <h3 className="text-sm font-semibold">
                {deal.title}
              </h3>
              <p className="text-xs text-gray-500">
                {deal.location}
              </p>

              <div className="flex justify-between items-center mt-2">
                <p className="text-teal-700 font-bold">
                  €{deal.price}
                  <span className="text-xs text-gray-500 font-normal">
                    /night
                  </span>
                </p>

                <span className="text-xs text-gray-500">
                  ⭐ {deal.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}