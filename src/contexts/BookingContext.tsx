"use client";

import React, { createContext, useContext, useState } from "react";

interface BookingData {
  serviceId: string | null;
  serviceName: string | null;
  providerId: string | null;
  providerName: string | null;
  date: string | null;
  time: string | null;
  patientName: string | null;
  patientPhone: string | null;
  patientAddress: string | null;
  notes: string | null;
}

interface BookingContextType {
  bookingData: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const initialBookingData: BookingData = {
  serviceId: null,
  serviceName: null,
  providerId: null,
  providerName: null,
  date: null,
  time: null,
  patientName: null,
  patientPhone: null,
  patientAddress: null,
  notes: null,
};

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);

  const updateBooking = (data: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBookingData(initialBookingData);
  };

  return (
    <BookingContext.Provider value={{ bookingData, updateBooking, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}
