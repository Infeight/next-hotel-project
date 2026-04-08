"use client";

// import { , Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] text-gray-600 px-6 md:px-12 py-12">
      
      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* LEFT */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            LUXE_STAY
          </h2>

          <p className="text-sm leading-relaxed mb-4 max-w-sm">
            Defining the future of luxury travel. Our editorial approach ensures every stay is a masterpiece of hospitality.
          </p>

          {/* Social Icons */}
          {/* <div className="flex gap-3">
            <div className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer">
              <Facebook size={16} />
            </div>
            <div className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer">
              <Twitter size={16} />
            </div>
            <div className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer">
              <Youtube size={16} />
            </div>
          </div> */}
        </div>

        {/* EXPLORE */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 mb-4">
            EXPLORE
          </h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-black cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-black cursor-pointer">
              Terms of Service
            </li>
            <li className="hover:text-black cursor-pointer">
              Help Center
            </li>
            <li className="hover:text-black cursor-pointer">
              Partner with Us
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 mb-4">
            CONTACT
          </h3>

          <p className="text-sm leading-relaxed">
            Hyderabad <br />
            India <br />
            itrust@luxestay.com
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-300 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-3">
        
        <p>© 2026 LUXE_STAY. Editorial Travel Experiences.</p>

        <div className="flex gap-6">
          <span className="hover:text-black cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-black cursor-pointer">
            Terms of Service
          </span>
        </div>
      </div>
    </footer>
  )};
