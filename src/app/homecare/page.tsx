"use client";

import { useRouter } from "next/navigation";
import { homecareServices } from "@/app/homecare/data";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomecareServicesPage() {
  const router = useRouter();
  const { updateBooking } = useBooking();

  const handleBookNow = (serviceId: string, serviceName: string) => {
    updateBooking({ serviceId, serviceName, providerId: null, providerName: null });
    router.push("/homecare/providers");
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-8">
      <section className="mb-6">
        <h1 className="text-2xl font-semibold mb-1">Homecare Services</h1>
        <p className="text-sm text-muted-foreground mb-6">Choose one service to start your booking flow.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {homecareServices.map((service) => (
          <Card
            key={service.id}
            className="h-full p-6 border border-muted rounded-xl bg-card shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <CardContent className="p-0 flex flex-col h-full">
              <div className="flex-1">
                <CardHeader className="space-y-1 p-0">
                  <CardTitle className="text-lg font-medium mb-1">{service.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground mb-4">{service.description}</CardDescription>
                </CardHeader>
              </div>

              <Button
                variant="default"
                className="w-full mt-4 rounded-lg py-3 shadow-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-all duration-200"
                onClick={() => handleBookNow(service.id, service.name)}
              >
                Book Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
