"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/contexts/BookingContext";
import { Star, ChevronRight, ArrowLeft } from "lucide-react";

const providersData: Record<
  string,
  Array<{
    id: string;
    name: string;
    experience: string;
    rating: number;
    reviews: number;
    specialty: string;
  }>
> = {
  nursing: [
    {
      id: "p1",
      name: "Anjali Kumar",
      experience: "8 years",
      rating: 4.9,
      reviews: 156,
      specialty: "Home Nursing",
    },
    {
      id: "p2",
      name: "Priya Singh",
      experience: "6 years",
      rating: 4.8,
      reviews: 142,
      specialty: "Care Management",
    },
    {
      id: "p3",
      name: "Neha Patel",
      experience: "10 years",
      rating: 4.9,
      reviews: 189,
      specialty: "Chronic Disease",
    },
  ],
  physiotherapy: [
    {
      id: "p4",
      name: "Rakesh Sharma",
      experience: "12 years",
      rating: 4.9,
      reviews: 167,
      specialty: "Sports Injury",
    },
    {
      id: "p5",
      name: "Deepak Verma",
      experience: "9 years",
      rating: 4.7,
      reviews: 134,
      specialty: "Rehabilitation",
    },
  ],
  "diabetes-management": [
    {
      id: "p6",
      name: "Dr. Meera Gupta",
      experience: "15 years",
      rating: 4.95,
      reviews: 203,
      specialty: "Diabetes Care",
    },
    {
      id: "p7",
      name: "Dr. Arjun Das",
      experience: "11 years",
      rating: 4.8,
      reviews: 156,
      specialty: "Endocrinology",
    },
  ],
  "post-operative-care": [
    {
      id: "p8",
      name: "Sanjana Malhotra",
      experience: "13 years",
      rating: 4.95,
      reviews: 178,
      specialty: "Post-Op Care",
    },
    {
      id: "p9",
      name: "Vikram Singh",
      experience: "10 years",
      rating: 4.8,
      reviews: 145,
      specialty: "Surgical Recovery",
    },
  ],
  "mental-health": [
    {
      id: "p10",
      name: "Dr. Asha Joshi",
      experience: "14 years",
      rating: 4.9,
      reviews: 181,
      specialty: "Counseling",
    },
    {
      id: "p11",
      name: "Dr. Rohit Mehta",
      experience: "9 years",
      rating: 4.7,
      reviews: 128,
      specialty: "Psychology",
    },
  ],
  "elder-care": [
    {
      id: "p12",
      name: "Savitri Devi",
      experience: "16 years",
      rating: 4.95,
      reviews: 211,
      specialty: "Senior Care",
    },
    {
      id: "p13",
      name: "Kapil Nair",
      experience: "8 years",
      rating: 4.8,
      reviews: 139,
      specialty: "Elder Support",
    },
  ],
};

export default function ProvidersPage() {
  const router = useRouter();
  const { bookingData, updateBooking } = useBooking();

  if (!bookingData.serviceId) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-slate-600">No service selected. Please go back.</p>
        <button
          onClick={() => router.push("/homecare")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Back to Services
        </button>
      </div>
    );
  }

  const providers = providersData[bookingData.serviceId] || [];

  const handleSelectProvider = (providerId: string, providerName: string) => {
    updateBooking({ providerId, providerName });
    router.push("/homecare/booking");
  };

  const handleBack = () => {
    router.push("/homecare");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={handleBack}
        className="mb-6 inline-flex items-center gap-2 rounded-lg text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Services</span>
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Available Providers
        </h1>
        <p className="mt-2 text-base text-slate-600">
          {bookingData.serviceName} - Select a provider for your booking
        </p>
      </div>

      {providers.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-slate-600">
            No providers available for this service.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900">
                  {provider.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {provider.specialty}
                </p>
                <div className="mt-3 flex items-center gap-6 text-sm text-slate-600">
                  <span>Experience: {provider.experience}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span>
                      {provider.rating} ({provider.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSelectProvider(provider.id, provider.name)}
                className="inline-flex items-center justify-between whitespace-nowrap rounded-lg border border-blue-500 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition duration-300 hover:bg-blue-100 sm:w-auto"
              >
                <span>Select Provider</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
