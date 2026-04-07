"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Download, Plus, List } from "lucide-react";
import { jsPDF } from "jspdf";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConfirmationPage() {
  const router = useRouter();
  const { bookingData, resetBooking } = useBooking();

  const bookingId = useMemo(() => {
    return `SVL-HC-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
  }, []);

  const handleBookAnother = () => {
    resetBooking();
    router.push("/homecare");
  };

  const handleViewBookings = () => {
    router.push("/my-bookings");
  };

  const handleDownloadReceipt = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    const left = 52;
    const right = 543;
    let y = 58;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("SevaLink", left, y);

    y += 22;
    doc.setFontSize(22);
    doc.text("Booking Confirmation", left, y);

    y += 24;
    doc.setDrawColor(226, 232, 240);
    doc.line(left, y, right, y);

    y += 22;
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(left, y, right - left, 56, 8, 8, "F");
    doc.setFontSize(11);
    doc.setTextColor(22, 101, 52);
    doc.text("Booking ID", left + 14, y + 20);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(bookingId, left + 14, y + 41);

    doc.setTextColor(17, 24, 39);
    y += 84;

    const infoRows: Array<[string, string]> = [
      ["Service", bookingData.serviceName ?? "-"],
      ["Provider", bookingData.providerName ?? "-"],
      ["Date", bookingData.date ?? "-"],
      ["Time", bookingData.time ?? "-"],
    ];

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Booking Details", left, y);

    y += 18;
    doc.setFontSize(11);

    infoRows.forEach(([label, value], index) => {
      const isLeftColumn = index % 2 === 0;
      const x = isLeftColumn ? left : left + 255;
      const rowY = y + Math.floor(index / 2) * 46;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 116, 139);
      doc.text(label, x, rowY);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42);
      doc.text(value, x, rowY + 18);
    });

    y += 106;
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(left, y, right - left, 128, 8, 8, "F");
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(left, y, right - left, 128, 8, 8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(17, 24, 39);
    doc.text("Patient Details", left + 14, y + 22);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text("Patient Name", left + 14, y + 44);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text(bookingData.patientName ?? "-", left + 14, y + 62);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text("Address", left + 14, y + 86);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);

    const wrappedAddress = doc.splitTextToSize(bookingData.patientAddress ?? "-", right - left - 28);
    doc.text(wrappedAddress, left + 14, y + 104);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text("Thank you for choosing SevaLink", left, 790);

    doc.save(`${bookingId}-receipt.pdf`);
  };

  return (
    <section className="w-full bg-[#f6e8d8] py-16 sm:py-20">
      <main className="max-w-6xl mx-auto px-6 space-y-10">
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
            Booking Complete
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Booking <span className="text-emerald-600">Confirmed</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-muted-foreground sm:text-lg">
            Your homecare booking is successfully recorded and ready for provider coordination.
          </p>
        </section>

        <div className="mx-auto max-w-3xl animate-in fade-in-0 zoom-in-95 duration-300 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            <div>
              <p className="font-semibold text-emerald-700">Booking Confirmed Successfully</p>
              <p className="text-sm text-emerald-700/90">You will receive a confirmation message shortly.</p>
            </div>
          </div>
        </div>

        <Card className="mx-auto max-w-3xl rounded-2xl border border-border/70 bg-white/95 shadow-lg">
          <CardHeader className="p-6 pb-0 space-y-4">
            <CardTitle className="text-xl font-semibold">Booking Summary</CardTitle>

          <div className="rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Booking ID</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{bookingId}</p>
          </div>
          </CardHeader>

          <CardContent className="p-6 space-y-6 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Service</p>
                <p className="mt-1 font-semibold text-foreground">{bookingData.serviceName ?? "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Provider</p>
                <p className="mt-1 font-semibold text-foreground">{bookingData.providerName ?? "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Date</p>
                <p className="mt-1 font-semibold text-foreground">{bookingData.date ?? "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Time</p>
                <p className="mt-1 font-semibold text-foreground">{bookingData.time ?? "-"}</p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-4">
              <p className="font-semibold">Patient Details</p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Patient Name</p>
              <p className="mt-1 font-medium text-foreground">{bookingData.patientName ?? "-"}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Phone</p>
              <p className="mt-1 font-medium text-foreground">{bookingData.patientPhone ?? "-"}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Address</p>
              <p className="mt-1 font-medium text-foreground">{bookingData.patientAddress ?? "-"}</p>
            </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full rounded-xl border-emerald-200 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50"
                onClick={handleDownloadReceipt}
              >
                <Download className="h-4 w-4" />
                Download Receipt
              </Button>

              <Button
                type="button"
                variant="outline"
                className="h-11 w-full rounded-xl border-emerald-200 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50"
                onClick={handleViewBookings}
              >
                <List className="h-4 w-4" />
                View Bookings
              </Button>
            </div>

            <div>
              <Button
                size="lg"
                className="h-11 w-full rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700"
                onClick={handleBookAnother}
              >
                <Plus className="h-4 w-4" />
                Book Another Service
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </section>
  );
}
