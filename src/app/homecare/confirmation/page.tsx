"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/contexts/BookingContext";
import { CheckCircle2, Home } from "lucide-react";

export default function ConfirmationPage() {
  const router = useRouter();
  const { bookingData, resetBooking } = useBooking();

  if (!bookingData.serviceId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-slate-600">No booking found.</p>
        <button
          onClick={() => router.push("/homecare")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const handleNewBooking = () => {
    resetBooking();
    router.push("/homecare");
  };

  const handleBackHome = () => {
    resetBooking();
    router.push("/");
  };

  const bookingId = `SVL-HC-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-6">
        {/* Success Message */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Booking Confirmed!
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Your homecare service booking has been successfully confirmed.
          </p>
        </div>

        {/* Booking Details Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-6 pb-6 border-b border-slate-200">
            <p className="text-sm text-slate-600">Booking Reference</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">
              {bookingId}
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-600">Service</p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {bookingData.serviceName}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-600">Provider</p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {bookingData.providerName}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-600">Date</p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {bookingData.date}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-600">Time</p>
                <p className="mt-2 text-base font-semibold text-slate-900">
                  {bookingData.time}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-200 pt-4">
              <div>
                <p className="text-sm text-slate-600">Patient Name</p>
                <p className="mt-1 text-base font-medium text-slate-900">
                  {bookingData.patientName}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-600">Contact Number</p>
                <p className="mt-1 text-base font-medium text-slate-900">
                  {bookingData.patientPhone}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-600">Address</p>
                <p className="mt-1 text-base font-medium text-slate-900">
                  {bookingData.patientAddress}
                </p>
              </div>

              {bookingData.notes && (
                <div>
                  <p className="text-sm text-slate-600">Additional Notes</p>
                  <p className="mt-1 text-base font-medium text-slate-900">
                    {bookingData.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <h3 className="font-semibold text-blue-900">What happens next?</h3>
          <ul className="mt-3 space-y-2 text-sm text-blue-800">
            <li>
              • You'll receive a confirmation SMS and email shortly
            </li>
            <li>
              • The provider will contact you 24 hours before the appointment
            </li>
            <li>
              • Keep your booking reference handy for any queries
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleNewBooking}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Book Another Service
          </button>
          <button
            onClick={handleBackHome}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Home className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
