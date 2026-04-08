'use client';

import React from 'react'
import { useState } from 'react';
import { Loader2 } from "lucide-react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { useRouter } from "next/navigation";

const SearchBarHome = () => {

  const [location, setLocation] = useState('');
  const [dates, setDates] = useState({ start: "", end: "" });
  const [searching, setSearching] = useState(false);
  const router = useRouter();


  const handleSearch = async() => {
    setSearching(true);

     const queryParams = new URLSearchParams({
      city: location,
      checkIn: dates.start,
      checkOut: dates.end
     }).toString();
    
     router.push(
    `/hotels?${queryParams}`
  );

  }



  return (
    <div>
              {/* Search Bar */}
        <div className="mt-8 text-black bg-white/90 backdrop-blur-md p-4 rounded-3xl flex flex-col justify-between md:flex-row gap-4 items-center shadow-lg">
          
          {/* Location */}
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-full w-full md:w-auto">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-full w-full md:w-auto">
            <MapPin size={16} className='text-black' />
            <input
              placeholder="Where to next?"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent outline-none text-sm text-black"
            />
          </div>

          {/* Dates */}
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-full w-full md:w-auto">
            {/* <Calendar size={16} className='text-black' /> */}
            <label htmlFor="startDate" className='text-white bg-teal-600 w-fit px-2 py-1 rounded-2xl'>Check In</label>

            <input type="date" name='startDate' placeholder="Dates"
              value={dates.start}
              onChange={(e) => {
                setDates((prev) => ({ ...prev, start: e.target.value }));
              }}
            />
           
          </div>

           <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-full w-full md:w-auto">
            {/* <Calendar size={16} className='text-black' /> */}

             <label htmlFor="endDate" className='text-white bg-teal-600 w-fit px-2 py-1 rounded-2xl'>Check Out</label>
            <input type="date" name='endDate' placeholder="Dates"
              value={dates.end}
              onChange={(e) => {
                setDates((prev) => ({ ...prev, end: e.target.value }));
              }}
            />

           
          </div>

          </div> 

          {/* Button */}
          <button
          onClick={()=>{handleSearch()}}
          disabled={searching}
          className={`bg-teal-600 text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all ${searching ? 'opacity-70 cursor-not-allowed' : 'hover:bg-teal-700'}`}>
            {searching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            {searching ? 'Searching...' : 'Search Stays'}
          </button>
        </div>
    </div>
  )
}

export default SearchBarHome
