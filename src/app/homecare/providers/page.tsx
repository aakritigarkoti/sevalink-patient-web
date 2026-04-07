"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { providersData } from "@/app/homecare/data";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProvidersPage() {
  const router = useRouter();
  const { bookingData, updateBooking } = useBooking();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const providers = useMemo(() => {
    if (!bookingData.serviceId) {
      return [];
    }
    return providersData[bookingData.serviceId] ?? [];
  }, [bookingData.serviceId]);

  const handleBookNow = (providerId: string, providerName: string) => {
    updateBooking({ providerId, providerName });
    router.push("/homecare/booking");
  };

  return (
    <section className="w-full bg-[#f6e8d8] py-16 sm:py-20">
      <main className="max-w-6xl mx-auto px-6">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="mb-4 rounded-md"
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <section className="mb-12 text-center">
          <p className="inline-flex rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
            Select Your Care Professional
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Choose Your <span className="text-emerald-600">Provider</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-muted-foreground">
            Select a trusted homecare professional and continue your booking in a few quick steps.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {providers.map((provider) => (
            <Card
              key={provider.id}
              className="h-full rounded-2xl border border-border/70 bg-white/90 p-6 text-foreground shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-full flex flex-col justify-between">
                <CardHeader className="p-0 mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 ring-2 ring-emerald-200 flex items-center justify-center text-sm font-medium text-emerald-700">
                      {getInitials(provider.name)}
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">{provider.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{provider.experience} experience</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-0 flex-1">
                  <div className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-1 text-sm text-emerald-700">
                    <span className="mr-1">⭐</span>
                    <span className="font-medium">{provider.rating}</span>
                    <span className="ml-1 text-emerald-700/90">/ 5</span>
                  </div>
                </CardContent>

                <Button
                  variant="default"
                  className="mt-4 h-11 w-full rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
                  onClick={() => handleBookNow(provider.id, provider.name)}
                >
                  Book Now
                </Button>
              </div>
            </Card>
          ))}

          {!providers.length ? (
            <Card className="sm:col-span-2 lg:col-span-3 rounded-2xl border border-border/70 bg-white/90 shadow-md">
              <CardContent className="py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No providers available for the selected service.
                </p>
              </CardContent>
            </Card>
          ) : null}
        </section>
      </main>
    </section>
  );
}
