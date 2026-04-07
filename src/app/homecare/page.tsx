"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/contexts/BookingContext";
import { ChevronRight } from "lucide-react";

const services = [
  {
    id: "nursing",
    name: "Nursing Care",
    description: "Professional nursing assistance at home",
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    description: "Rehabilitation and physical therapy",
  },
  {
    id: "diabetes-management",
    name: "Diabetes Management",
    description: "Expert care for diabetes management",
  },
  {
    id: "post-operative-care",
    name: "Post-Operative Care",
    description: "Care after surgical procedures",
  },
  {
    id: "mental-health",
    name: "Mental Health Support",
    description: "Professional counseling and support",
  },
  {
    id: "elder-care",
    name: "Elder Care",
    description: "Compassionate care for seniors",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const { updateBooking } = useBooking();

  const handleBookNow = (serviceId: string, serviceName: string) => {
    updateBooking({ serviceId, serviceName });
    router.push("/homecare/providers");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Homecare Services
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Choose a service to get started with your booking
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md"
          >
            <div className="mb-4 flex-1">
              <h3 className="text-lg font-semibold text-slate-900">
                {service.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {service.description}
              </p>
            </div>

            <button
              onClick={() => handleBookNow(service.id, service.name)}
              className="inline-flex items-center justify-between rounded-lg border border-blue-500 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition duration-300 hover:bg-blue-100"
            >
              <span>Book Now</span>
              <ChevronRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
