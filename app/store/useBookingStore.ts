
import { create } from "zustand";

interface BookingState {
  selectedHotel: any;
  setSelectedHotel: (hotel: any) => void;
  clearHotel: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedHotel: null,

  setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),

  clearHotel: () => set({ selectedHotel: null }),
}));