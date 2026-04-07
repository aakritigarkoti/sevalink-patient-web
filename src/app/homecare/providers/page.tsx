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
    <main className="max-w-5xl mx-auto px-6 py-8">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="mb-3 rounded-md"
        onClick={() => router.back()}
        aria-label="Go back"
      >
        <ArrowLeft className="h-4 w-4" />
      </Button>

      <section className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold">Providers</h1>
        <p className="text-sm text-muted-foreground">Available providers for selected service</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => (
          <Card
            key={provider.id}
            className="h-full p-6 border rounded-xl bg-card text-foreground shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <div className="h-full flex flex-col justify-between">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-muted ring-2 ring-muted flex items-center justify-center text-sm font-medium">
                    {getInitials(provider.name)}
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">{provider.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{provider.experience} experience</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-0 flex-1">
                <div className="inline-flex items-center rounded-full bg-muted px-2 py-1 text-sm text-foreground">
                  <span className="mr-1">⭐</span>
                  <span className="font-medium">{provider.rating}</span>
                  <span className="ml-1 text-muted-foreground">/ 5</span>
                </div>
              </CardContent>

              <Button
                variant="default"
                className="w-full mt-4 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={() => handleBookNow(provider.id, provider.name)}
              >
                Book Now
              </Button>
            </div>
          </Card>
        ))}

        {!providers.length ? (
          <Card className="sm:col-span-2 lg:col-span-3">
            <CardContent className="py-6">
              <p className="text-sm text-muted-foreground">
                No providers available for the selected service.
              </p>
            </CardContent>
          </Card>
        ) : null}
      </section>

    </main>
  );
}
