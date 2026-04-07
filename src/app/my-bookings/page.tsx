"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, CalendarClock, Clock3, Plus, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type BookingStatus = "Upcoming" | "Completed";

type BookingItem = {
  id: string;
  service: string;
  provider: string;
  date: string;
  time: string;
  status: BookingStatus;
  address: string;
};

const bookingHistory: BookingItem[] = [
  {
    id: "SVL-HC-A7X4D2Q1",
    service: "Nursing Care",
    provider: "Anjali Kumar",
    date: "12 Apr 2026",
    time: "10:30 AM",
    status: "Upcoming",
    address: "Rajkot, Gujarat",
  },
  {
    id: "SVL-HC-H3M8V9P2",
    service: "Physiotherapy",
    provider: "Rakesh Sharma",
    date: "08 Apr 2026",
    time: "04:00 PM",
    status: "Completed",
    address: "Ahmedabad, Gujarat",
  },
  {
    id: "SVL-HC-N1K5R4Y7",
    service: "Elder Care",
    provider: "Savitri Devi",
    date: "15 Apr 2026",
    time: "09:00 AM",
    status: "Upcoming",
    address: "Rajkot, Gujarat",
  },
  {
    id: "SVL-HC-T6B2F8L3",
    service: "Diabetes Management",
    provider: "Dr. Meera Gupta",
    date: "03 Apr 2026",
    time: "11:00 AM",
    status: "Completed",
    address: "Ahmedabad, Gujarat",
  },
];

export default function MyBookingsPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<"All" | BookingStatus>("All");
  const [searchText, setSearchText] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleBookings = useMemo(() => {
    return bookingHistory.filter((booking) => {
      const matchesFilter = activeFilter === "All" || booking.status === activeFilter;

      const query = searchText.trim().toLowerCase();
      const matchesSearch =
        query.length === 0 ||
        booking.id.toLowerCase().includes(query) ||
        booking.service.toLowerCase().includes(query) ||
        booking.provider.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchText]);

  return (
    <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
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

      <section className="space-y-2">
        <h1 className="text-2xl font-semibold">My Bookings</h1>
        <p className="text-sm text-muted-foreground">Track and manage all your previous and upcoming bookings.</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by booking ID, service, or provider"
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={activeFilter === "All" ? "default" : "outline"}
            className={activeFilter === "All" ? "bg-emerald-600 text-white hover:bg-emerald-700" : ""}
            onClick={() => setActiveFilter("All")}
          >
            All
          </Button>
          <Button
            type="button"
            size="sm"
            variant={activeFilter === "Upcoming" ? "default" : "outline"}
            className={activeFilter === "Upcoming" ? "bg-emerald-600 text-white hover:bg-emerald-700" : ""}
            onClick={() => setActiveFilter("Upcoming")}
          >
            Upcoming
          </Button>
          <Button
            type="button"
            size="sm"
            variant={activeFilter === "Completed" ? "default" : "outline"}
            className={activeFilter === "Completed" ? "bg-emerald-600 text-white hover:bg-emerald-700" : ""}
            onClick={() => setActiveFilter("Completed")}
          >
            Past
          </Button>
        </div>
      </section>

      <section className="grid gap-4">
        {visibleBookings.length ? (
          visibleBookings.map((booking) => {
            const isExpanded = expandedId === booking.id;

            return (
              <Card key={booking.id} className="rounded-xl border border-muted bg-card shadow-sm">
                <CardHeader className="p-5 pb-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-base font-semibold">{booking.service}</CardTitle>
                      <p className="text-sm text-muted-foreground">Booking ID: {booking.id}</p>
                    </div>

                    <span
                      className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                        booking.status === "Upcoming"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="p-5 pt-0">
                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CalendarClock className="h-4 w-4" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock3 className="h-4 w-4" />
                      <span>{booking.time}</span>
                    </div>
                  </div>

                  {isExpanded ? (
                    <div className="mt-4 rounded-lg border border-border bg-muted/30 p-3 text-sm">
                      <p className="text-muted-foreground">Provider: <span className="font-medium text-foreground">{booking.provider}</span></p>
                      <p className="mt-1 text-muted-foreground">Address: <span className="font-medium text-foreground">{booking.address}</span></p>
                    </div>
                  ) : null}

                  <div className="mt-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full sm:w-auto"
                      onClick={() => setExpandedId(isExpanded ? null : booking.id)}
                    >
                      {isExpanded ? "Hide Details" : "View Details"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card className="rounded-xl border border-border">
            <CardContent className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground">No bookings found for the selected filter/search.</p>
              <Button
                type="button"
                size="lg"
                className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                onClick={() => router.push("/homecare")}
              >
                <Plus className="h-4 w-4" />
                Book Your First Service
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
