"use client"

import React from 'react'

import Navbar from '../_components/navbar'
import { Zap } from 'lucide-react'
import Footer from '../_components/footer';
import { useEffect, useState } from 'react';
import ErrorFallback from '../_components/error_fallback';
import EmptyState from '../_components/empty_state';

import DealGridCard from '../_components/hot_deals_components/deal_card';


const Live_locations = () => {

   const [deals, setDeals] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(false);

   const fetchDeals = () => {
     setLoading(true);
     setError(false);
     fetch("/api/hotel/hotdeals")
       .then(res => {
         if (!res.ok) throw new Error("Failed to fetch deals");
         return res.json();
       })
       .then(data => {
         setDeals(data.deals || []);
         setLoading(false);
       })
       .catch(err => {
         console.error("Hot deals fetch error:", err);
         setError(true);
         setLoading(false);
       });
   };

  useEffect(() => {
    fetchDeals();
  }, []);

  return (
    <div>
      <Navbar />

    <section className="px-6 md:px-12 py-12 bg-[#f5f5f5]">
      
      {/* TOP CONTENT */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        
        {/* LEFT */}
        <div>
          <p className="text-xs tracking-[0.2em] text-teal-600 font-semibold">
            EXCLUSIVE ACCESS
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2 leading-tight">
            Last Minute <br />
            <span className="text-cyan-500">Cancellations</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl text-sm md:text-base">
            High-end luxury suites made available due to sudden schedule changes. Premium stays at unprecedented values, valid for the next 24 hours only.
          </p>
        </div>

        {/* RIGHT BADGE */}
        <div className="bg-lime-400 text-black px-5 py-3 rounded-full flex items-center gap-2 font-semibold text-sm shadow">
          <Zap size={16} />
          NEW DEALS ADDED
        </div>
      </div>
    </section>

   {/* hot deals section */}

    <section className="px-6 md:px-12 py-12 bg-[#f5f5f5]">

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-3xl h-72 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <ErrorFallback
          title="Unable to Load Hot Deals"
          message="We couldn't fetch the latest deals right now. Please check your connection and try again."
          onRetry={fetchDeals}
        />
      ) : deals.length === 0 ? (
        <EmptyState
          title="No Hot Deals Available"
          message="There are no last-minute deals at the moment. Check back soon for new offers!"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal, i) => (
            <DealGridCard key={i} deal={deal} />
          ))}
        </div>
      )}
    </section>


   <Footer/>

    </div>
  )
}

export default Live_locations
