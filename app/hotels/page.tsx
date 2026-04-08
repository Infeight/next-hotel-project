import Image from "next/image";
import Navbar from "../_components/navbar";
import HotelGrid from "../_components/hotel_components/all_hotels";
import FilterSidebar from "../_components/hotel_components/side_bar";
import Footer from "../_components/footer";

export default async function Home({searchParams}:any) {
  const params = await searchParams;
  console.log("Page searchParams:", params);
  return (
   <div>
     <Navbar/>

       <section className="w-full px-6 md:px-12 py-10 bg-[#f7f7f7]">
      <p className="text-xs tracking-[0.2em] text-teal-700 font-semibold mb-3">
        CURATED SELECTION
      </p>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Experience the Extraordinary
          </h1>

          <p className="text-gray-500 mt-2 text-sm md:text-base max-w-xl">
            Discover hand-picked sanctuaries that redefine luxury living across the globe.
          </p>
        </div>

      </div>
    </section>

    <div className="flex flex-col lg:flex-row justify-between">
  <FilterSidebar searchParams={params} />
  <HotelGrid searchParams={params} />
</div>
     

     <Footer/>
     
   </div>
  );
}
