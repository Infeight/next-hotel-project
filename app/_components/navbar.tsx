"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Bell } from "lucide-react";
import { useEffect,useState } from "react";


import Link from "next/link";

export default function Navbar() {

  const[user,setUser] = useState<any>(null);

  useEffect(()=>{
    async function fetchUser(){
      const res = await fetch("/api/user/me", { credentials: "include" });

      if(res.ok){
        const data = await res.json();
        // console.log(data.user);
        setUser(data.user);
      } else {
        setUser(null);
        console.debug("/api/user/me returned", res.status, await res.text());
      }
    }
    fetchUser();
  }, []);

    const pathName = usePathname();

  return (
    <nav className="w-full h-16 sticky top-0 z-100 flex items-center justify-between px-6 bg-white border-b border-gray-200">
      
      {/* LEFT SECTION */}
      <div className="flex items-center gap-10">
        
        {/* Logo */}
       <Link href={"/"}>
        <h1 className="text-lg text-black font-bold tracking-wide">
          LUXE_STAY
        </h1></Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="/hotels" className={pathName === "/hotels" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "text-gray-600 hover:text-black cursor-pointer"}>
            Hotels
          </a>
          <a href="/bookings" className={pathName === "/bookings" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "text-gray-600 hover:text-black cursor-pointer"}>
            Bookings
          </a>
          <a href="/hot_deals" className={pathName === "/hot_deals" ? "text-blue-600 border-b-2 border-blue-600 pb-1" : "text-gray-600 hover:text-black cursor-pointer"}>
            Hot deals
          </a>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">
        
        {/* Search */}
       {/* {
        pathName === "/hotels" && (
           <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-2 w-64">
          <Search size={16} className="text-gray-500" />
          <input
            type="text"
            name="search"
            placeholder="Search destinations..."
            className="bg-transparent outline-none text-black text-sm ml-2 w-full placeholder-gray-500"
          />
        </div>
        )
       } */}

       {/* login */}

       {
        !user && (
          <Link href={"/auth/login"}>
          <button className="bg-teal-700 text-white px-4 py-2 rounded-full text-sm hover:bg-teal-800 transition">
            Login
          </button>
          </Link>
        )}
        {/* Notification */}
        <button className="p-2 rounded-full text-black hover:bg-gray-100">
          <Bell size={18} />
        </button>

        {/* Profile */}
        <div className="w-9 h-9 rounded-full overflow-hidden border cursor-pointer flex items-center justify-center bg-teal-600 text-white text-xs font-bold">
          {user? user.userName.charAt(0).toUpperCase() : "U"}
        </div>
      </div>
    </nav>
  );
}