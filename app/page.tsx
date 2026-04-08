import React from 'react'
import Image from 'next/image'
import Navbar from './_components/navbar'
import SearchBarHome from './_components/home_components/search_bar_home'
import BestDeals from './_components/home_components/best_deals'
import Footer from './_components/footer'

const Home = () => {
  return (
    <div>
      <Navbar />

       <section className="relative w-full h-[700px] flex items-center">
      
      {/* Background Image */}
      <div className="absolute inset-0 bg-black/70">
        <img
          src="/hero.jpg"
          className="w-full h-full object-cover"
          alt="hero"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12">
        
        {/* Tag */}
        <span className="bg-lime-400 text-black text-xs px-4 py-1 rounded-full font-semibold">
          LIMITED TIME OFFERS
        </span>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight">
          The Ethereal <br />
          <span className="text-cyan-400">Concierge.</span>
        </h1>

        {/* home search bar */}
        <SearchBarHome/>

        
      </div>
    </section>

    {/* editorial selections */}

       <section className="px-6 md:px-12 py-12 bg-[#f5f5f5]">
      
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.2em] text-teal-600 font-semibold">
          THE EDITORIAL SELECTION
        </p>
        <h2 className="text-3xl font-bold text-gray-900 mt-2">
          Famous Hotels.
        </h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* BIG CARD - Left side, takes up 1 column on desktop */}
        <div className="lg:col-span-1 relative rounded-3xl overflow-hidden h-96 lg:h-full">
          <Image
            src="/taj_hotels.avif"
            alt="hotel"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
            <p className="text-white text-sm">⭐ 5.0 • 24 Reviews</p>

            <h3 className="text-white text-xl font-bold mt-2">
              Taj Hotels <br /> India
            </h3>

            <p className="text-gray-300 text-sm mt-2 max-w-xs">
             Known for luxury and heritage, including Taj Mahal Palace, Mumbai and Umaid Bhawan Palace, Jodhpur.
            </p>

            <button className="mt-4 bg-teal-600 text-white px-5 py-2 rounded-full w-fit">
              Explore Property
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - 2 columns for stacked layout */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* RIGHT TOP */}
          <div className="relative rounded-3xl overflow-hidden h-56">
            <Image
              src="/vivanta.jpg"
              alt="hotel"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40 p-4 flex items-end">
              <div>
                <h3 className="text-white font-semibold">
                  VIVANTA
                </h3>
                <p className="text-gray-300 text-xs">
                  Hyderabad, India
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT BOTTOM GRID */}
          <div className="grid grid-cols-2 gap-6">
            
            {/* SMALL 1 */}
            <div className="relative rounded-3xl overflow-hidden h-48">
              <Image
                src="/saleQtions.jpg"
                alt="hotel"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30 p-3 flex items-end">
                <div>
                  <h3 className="text-white text-sm font-semibold">
                    SeleQtions
                  </h3>
                  <p className="text-gray-300 text-xs">
                    Tata group, India
                  </p>
                </div>
              </div>
            </div>

            {/* SMALL 2 */}
            <div className="relative rounded-3xl overflow-hidden h-48">
              <Image
                src="/ginger.jpg"
                alt="hotel"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30 p-3 flex items-end">
                <div>
                  <h3 className="text-white text-sm font-semibold">
                    Ginger
                  </h3>
                  <p className="text-gray-300 text-xs">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* best deals */}
    <section className="px-6 bg-[#f5f5f5] md:px-12 py-12">
      <BestDeals/>
    </section>

    <Footer/>
    </div>

    
  )
}

export default Home
