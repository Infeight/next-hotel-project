"use client"

import React from 'react'

const Cancel_button = ({bookingId}: {bookingId: string}) => {

    const handleCancelBooking = async(bookingId: string)=>{
         try{
         const res = await fetch ('/api/hotel/cancelbooking',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify({bookingId: bookingId})
         });
         
         if(!res.ok){
             const error = await res.json();
             alert(`Error: ${error.error}`);
         } else {
             window.location.reload();
         }
         } catch(err){
             console.error(err);
         }
    }

  return (
    <button onClick={()=>{handleCancelBooking(bookingId)}} className="text-red-500 text-sm">
                  Cancel
                </button>
  )
}

export default Cancel_button
