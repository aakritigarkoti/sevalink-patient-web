"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/contexts/BookingContext";
import { useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";

export default function BookingPage() {
  const router = useRouter();
  const { bookingData, updateBooking } = useBooking();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!bookingData.serviceId || !bookingData.providerId) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-slate-600">
          Incomplete booking data. Please start over.
        </p>
        <button
          onClick={() => router.push("/homecare")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const handleBack = () => {
    if (currentStep === 1) {
      router.push("/homecare/providers");
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!bookingData.date) newErrors.date = "Please select a date";
    if (!bookingData.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!bookingData.patientName?.trim())
      newErrors.patientName = "Patient name is required";
    if (!bookingData.patientPhone?.trim())
      newErrors.patientPhone = "Phone number is required";
    if (!bookingData.patientAddress?.trim())
      newErrors.patientAddress = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleConfirmBooking = () => {
    router.push("/homecare/confirmation");
  };

  const steps = [
    { number: 1, title: "Date & Time" },
    { number: 2, title: "Patient Details" },
    { number: 3, title: "Confirmation" },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={handleBack}
        className="mb-6 inline-flex items-center gap-2 rounded-lg text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Complete Your Booking
        </h1>
        <p className="mt-2 text-base text-slate-600">
          {bookingData.serviceName} with {bookingData.providerName}
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8 flex gap-2">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`flex flex-1 items-center gap-2 rounded-lg px-4 py-3 transition ${
              step.number <= currentStep
                ? "bg-blue-100 text-blue-900"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full font-semibold ${
                step.number <= currentStep
                  ? "bg-blue-600 text-white"
                  : "bg-slate-300 text-slate-600"
              }`}
            >
              {step.number}
            </span>
            <span className="text-sm font-medium">{step.title}</span>
          </div>
        ))}
      </div>

      {/* Step 1: Date & Time */}
      {currentStep === 1 && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Select Date
            </label>
            <input
              type="date"
              value={bookingData.date || ""}
              onChange={(e) => updateBooking({ date: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.date && (
              <p className="mt-1 text-sm text-red-600">{errors.date}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Select Time
            </label>
            <select
              value={bookingData.time || ""}
              onChange={(e) => updateBooking({ time: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Choose a time slot</option>
              <option value="08:00">08:00 AM</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
              <option value="17:00">05:00 PM</option>
            </select>
            {errors.time && (
              <p className="mt-1 text-sm text-red-600">{errors.time}</p>
            )}
          </div>
        </div>
      )}

      {/* Step 2: Patient Details */}
      {currentStep === 2 && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Patient Name
            </label>
            <input
              type="text"
              value={bookingData.patientName || ""}
              onChange={(e) => updateBooking({ patientName: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter patient name"
            />
            {errors.patientName && (
              <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Phone Number
            </label>
            <input
              type="tel"
              value={bookingData.patientPhone || ""}
              onChange={(e) =>
                updateBooking({ patientPhone: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter phone number"
            />
            {errors.patientPhone && (
              <p className="mt-1 text-sm text-red-600">{errors.patientPhone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Address
            </label>
            <textarea
              value={bookingData.patientAddress || ""}
              onChange={(e) =>
                updateBooking({ patientAddress: e.target.value })
              }
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter full address"
              rows={4}
            />
            {errors.patientAddress && (
              <p className="mt-1 text-sm text-red-600">
                {errors.patientAddress}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900">
              Additional Notes (Optional)
            </label>
            <textarea
              value={bookingData.notes || ""}
              onChange={(e) => updateBooking({ notes: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Any additional information for the provider"
              rows={3}
            />
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {currentStep === 3 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Booking Summary
            </h3>
            <div className="space-y-4 border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Service:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.serviceName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Provider:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.providerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Date:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.date}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Time:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Patient Name:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.patientName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Phone:</span>
                <span className="font-medium text-slate-900">
                  {bookingData.patientPhone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Address:</span>
                <span className="max-w-xs text-right font-medium text-slate-900">
                  {bookingData.patientAddress}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <p className="text-sm text-emerald-800">
              Please review your booking details carefully. You'll receive a
              confirmation SMS and email once your booking is confirmed.
            </p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <button
          onClick={handleBack}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Back
        </button>
        {currentStep < 3 ? (
          <button
            onClick={handleNextStep}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={handleConfirmBooking}
            className="flex-1 rounded-lg border border-emerald-600 bg-emerald-600 px-4 py-3 font-medium text-white transition hover:bg-emerald-700"
          >
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}
