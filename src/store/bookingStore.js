import { create } from "zustand";

const STORAGE_KEY = "hair-rap-bookings";

const loadBookings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const persistBookings = (bookings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const useBookingStore = create((set) => ({
  bookings: loadBookings(),

  addBooking: (booking) =>
    set((state) => {
      const updated = [booking, ...state.bookings];
      persistBookings(updated);
      return { bookings: updated };
    }),

  cancelBooking: (bookingId) =>
    set((state) => {
      const updated = state.bookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: "Canceled" }
          : booking
      );
      persistBookings(updated);
      return { bookings: updated };
    }),

  completeBooking: (bookingId) =>
    set((state) => {
      const updated = state.bookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: "Completed" }
          : booking
      );
      persistBookings(updated);
      return { bookings: updated };
    }),
}));
