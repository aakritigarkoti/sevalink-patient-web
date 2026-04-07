"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { homecareServices } from "@/app/homecare/data";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const timeSlots = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function BookingFlowPage() {
  const router = useRouter();
  const { bookingData, updateBooking } = useBooking();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const progress = currentStep === 1 ? 33 : currentStep === 2 ? 66 : 100;

  const selectedServiceName = useMemo(() => {
    return (
      homecareServices.find((service) => service.id === bookingData.serviceId)?.name ?? ""
    );
  }, [bookingData.serviceId]);

  const validateStep = () => {
    const nextErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!bookingData.serviceId) {
        nextErrors.serviceId = "Please select a service.";
      }
    }

    if (currentStep === 2) {
      if (!bookingData.date) {
        nextErrors.date = "Please select a date.";
      }
      if (!bookingData.time) {
        nextErrors.time = "Please select a time.";
      }
    }

    if (currentStep === 3) {
      if (!bookingData.patientName?.trim()) {
        nextErrors.patientName = "Patient name is required.";
      }
      if (!bookingData.patientAddress?.trim()) {
        nextErrors.patientAddress = "Address is required.";
      }
      if (!bookingData.patientPhone?.trim()) {
        nextErrors.patientPhone = "Phone number is required.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) {
      return;
    }

    if (currentStep < 3) {
      setCurrentStep((step) => step + 1);
      return;
    }

    router.push("/homecare/confirmation");
  };

  const handlePrevious = () => {
    setErrors({});
    setCurrentStep((step) => Math.max(1, step - 1));
  };

  return (
    <section className="w-full bg-[#f6e8d8] py-16 sm:py-20">
      <main className="max-w-6xl mx-auto px-6 space-y-12">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="rounded-md"
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <section className="text-center">
          <p className="inline-flex rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
            Secure Booking Journey
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Complete Your <span className="text-emerald-600">Homecare</span> Booking
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-muted-foreground sm:text-lg">
            Follow the guided steps to schedule trusted care at home.
          </p>
        </section>

        <section className="rounded-3xl border border-border/70 bg-white/90 p-4 shadow-sm sm:p-6 lg:p-8">
          <div className="mx-auto max-w-2xl">
            <Card className="border border-border rounded-2xl bg-card shadow-lg">
            <CardHeader className="p-6 pb-0">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Step {currentStep}</span> of 3
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <p className={currentStep === 1 ? "font-semibold text-foreground" : "text-muted-foreground"}>Service</p>
                <p className={currentStep === 2 ? "text-center font-semibold text-foreground" : "text-center text-muted-foreground"}>Date & Time</p>
                <p className={currentStep === 3 ? "text-right font-semibold text-foreground" : "text-right text-muted-foreground"}>Patient Details</p>
              </div>

              <CardTitle className="text-xl font-semibold mt-5">
                {currentStep === 1 && "Select Service"}
                {currentStep === 2 && "Select Date & Time"}
                {currentStep === 3 && "Enter Patient Details"}
              </CardTitle>
            </CardHeader>

            <CardContent className="p-6 pt-6 space-y-6">
          {currentStep === 1 ? (
            <div className="space-y-4 animate-in fade-in-0 slide-in-from-right-1 duration-200">
              <div className="space-y-2">
                <Label htmlFor="service" className="text-sm font-semibold text-muted-foreground">Service selection</Label>
              <Select
                value={bookingData.serviceId ?? ""}
                onValueChange={(value) => {
                  const service = homecareServices.find((item) => item.id === value);
                  updateBooking({
                    serviceId: value,
                    serviceName: service?.name ?? null,
                  });
                }}
              >
                <SelectTrigger id="service" className="w-full transition-all duration-200">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {homecareServices.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.serviceId ? <p className="text-sm text-destructive">{errors.serviceId}</p> : null}
              </div>

              <div className="rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
                Summary: {selectedServiceName || "Service not selected"}
              </div>
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div className="space-y-4 animate-in fade-in-0 slide-in-from-right-1 duration-200">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-sm font-semibold text-muted-foreground">Date picker</Label>
                <Input
                  id="date"
                  type="date"
                  value={bookingData.date ?? ""}
                  onChange={(event) => updateBooking({ date: event.target.value })}
                  className="w-full transition-all duration-200"
                />
                {errors.date ? <p className="text-sm text-destructive">{errors.date}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-sm font-semibold text-muted-foreground">Time slot</Label>
                <Select
                  value={bookingData.time ?? ""}
                  onValueChange={(value) => updateBooking({ time: value })}
                >
                  <SelectTrigger id="time" className="w-full transition-all duration-200">
                    <SelectValue placeholder="Select a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.time ? <p className="text-sm text-destructive">{errors.time}</p> : null}
              </div>
            </div>
          ) : null}

          {currentStep === 3 ? (
            <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-1 duration-200">
              <section className="space-y-4">
                <h3 className="font-medium">Patient Info</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="patientName" className="text-sm font-semibold text-muted-foreground">Patient name</Label>
                  <Input
                    id="patientName"
                    value={bookingData.patientName ?? ""}
                    onChange={(event) => updateBooking({ patientName: event.target.value })}
                    placeholder="Enter patient name"
                    className="w-full transition-all duration-200"
                  />
                  {errors.patientName ? <p className="text-sm text-destructive">{errors.patientName}</p> : null}
                </div>

                  <div className="space-y-2">
                    <Label htmlFor="patientPhone" className="text-sm font-semibold text-muted-foreground">Phone number</Label>
                  <Input
                    id="patientPhone"
                    value={bookingData.patientPhone ?? ""}
                    onChange={(event) => updateBooking({ patientPhone: event.target.value })}
                    placeholder="Enter phone number"
                    className="w-full transition-all duration-200"
                  />
                  {errors.patientPhone ? <p className="text-sm text-destructive">{errors.patientPhone}</p> : null}
                </div>
              </div>
              </section>

              <section className="space-y-2">
                <h3 className="font-medium">Address</h3>
                <Label htmlFor="patientAddress" className="text-sm font-semibold text-muted-foreground">Address</Label>
                <Textarea
                  id="patientAddress"
                  value={bookingData.patientAddress ?? ""}
                  onChange={(event) => updateBooking({ patientAddress: event.target.value })}
                  placeholder="Enter complete address"
                  className="w-full transition-all duration-200"
                />
                {errors.patientAddress ? <p className="text-sm text-destructive">{errors.patientAddress}</p> : null}
              </section>

              <section className="space-y-2">
                <h3 className="font-medium">Notes</h3>
                <Label htmlFor="notes" className="text-sm font-semibold text-muted-foreground">Additional notes</Label>
                <Textarea
                  id="notes"
                  value={bookingData.notes ?? ""}
                  onChange={(event) => updateBooking({ notes: event.target.value })}
                  placeholder="Optional"
                  className="w-full transition-all duration-200"
                />
              </section>

              <section className="rounded-lg border border-border bg-muted/40 p-4 space-y-2">
                <p className="font-medium">Booking Summary</p>
                <p className="text-sm text-muted-foreground">Service: {bookingData.serviceName ?? "-"}</p>
                <p className="text-sm text-muted-foreground">Provider: {bookingData.providerName ?? "-"}</p>
                <p className="text-sm text-muted-foreground">Date: {bookingData.date ?? "-"}</p>
                <p className="text-sm text-muted-foreground">Time: {bookingData.time ?? "-"}</p>
              </section>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                Booking Confirmed after clicking "Confirm Booking".
              </div>
            </div>
          ) : null}

              <div className="flex justify-between mt-6">
                <Button
                  variant="outline"
                  className="h-11 rounded-xl border-emerald-200 px-6 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                <Button
                  className="h-11 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700"
                  onClick={handleNext}
                >
                  {currentStep < 3 ? "Next" : "Confirm Booking"}
                </Button>
              </div>
            </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </section>
  );
}
