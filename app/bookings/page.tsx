import React from 'react'
import Navbar from "../_components/navbar";

import DashboardHeader from '../_components/bookings_components/hero_section';
import UpcomingBookings from '../_components/bookings_components/upcoming_bookings';
import SavedHotels from '../_components/bookings_components/saved_hotels';
import BookingHistory from '../_components/bookings_components/booking_history';

import Footer from '../_components/footer';

const Bookings = () => {
  return (
    <div>
      <Navbar />

      <DashboardHeader />

      <UpcomingBookings />

      <div className='flex gap-20 justify-left bg-[#f5f5f5] px-6 md:px-12 py-12 items-start'>
        <SavedHotels />

      <BookingHistory />
      </div>

      <Footer/>
    </div>
  )
}

export default Bookings
