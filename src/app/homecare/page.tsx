"use client";

import { useRouter } from "next/navigation";
import {
  FlaskConical,
  HeartPulse,
  LucideIcon,
  ShieldPlus,
  Stethoscope,
  UserRound,
} from "lucide-react";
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

const serviceIcons: Record<string, LucideIcon> = {
  nursing: HeartPulse,
  physiotherapy: Stethoscope,
  "diabetes-management": FlaskConical,
  "post-operative-care": ShieldPlus,
  "mental-health": UserRound,
  "elder-care": HeartPulse,
};

export default function HomecareServicesPage() {
  const router = useRouter();
  const { updateBooking } = useBooking();

  const handleBookNow = (serviceId: string, serviceName: string) => {
    updateBooking({ serviceId, serviceName, providerId: null, providerName: null });
    router.push("/homecare/providers");
  };

  return (
    <section className="w-full bg-[#f6e8d8] py-16 sm:py-20">
      <main className="max-w-6xl mx-auto px-6">
        <section className="mb-12 text-center">
          <p className="inline-flex rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
            Home Healthcare Services
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Professional <span className="text-emerald-600">Care</span> at Home
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-muted-foreground">
            Book trusted care at your home in minutes with verified providers,
            clear scheduling, and a seamless healthcare experience.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {homecareServices.map((service) => {
            const Icon = serviceIcons[service.id] ?? HeartPulse;

            return (
              <Card
                key={service.id}
                className="h-full rounded-2xl border border-border/70 bg-white/90 p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="flex h-full flex-col p-0">
                  <div className="flex-1">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                      <Icon className="h-5 w-5" />
                    </div>

                    <CardHeader className="space-y-1 p-0">
                      <CardTitle className="mb-1 text-lg font-semibold text-foreground">
                        {service.name}
                      </CardTitle>
                      <CardDescription className="mb-4 text-sm leading-6 text-muted-foreground">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                  </div>

                  <Button
                    variant="default"
                    className="mt-4 h-11 w-full rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
                    onClick={() => handleBookNow(service.id, service.name)}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </section>
      </main>
    </section>
  );
}
