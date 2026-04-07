"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Bell,
  CalendarClock,
  CalendarPlus,
  ChevronRight,
  CreditCard,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  Stethoscope,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

const userName = "Patient";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Book Service", icon: CalendarPlus },
  { label: "My Bookings", icon: CalendarClock },
  { label: "Medical Records", icon: FileText },
  { label: "Payments", icon: CreditCard },
  { label: "Profile", icon: UserRound },
  { label: "Support", icon: LifeBuoy },
];

const quickActions = [
  { label: "Book Service", icon: Stethoscope },
  { label: "View Bookings", icon: CalendarClock },
  { label: "Medical Records", icon: FileText },
  { label: "Payments", icon: Wallet },
];

const recentBookings = [
  {
    service: "Physiotherapy Session",
    date: "12 Apr 2026, 10:30 AM",
    status: "Confirmed",
  },
  {
    service: "Nursing Visit",
    date: "10 Apr 2026, 06:00 PM",
    status: "Pending",
  },
  {
    service: "Doctor Consultation",
    date: "08 Apr 2026, 09:15 AM",
    status: "Completed",
  },
];

function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900 animate-page-enter">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white/95 shadow-[0_20px_45px_rgba(15,23,42,0.06)] backdrop-blur transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <div className="flex items-center gap-3">
              <Image
                src="/SevaLink-logo-r.png"
                alt="SevaLink"
                width={200}
                height={56}
                priority
                className="h-14 w-auto object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 px-4 py-5">
            <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
              Navigation
            </p>
            <ul className="space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition duration-200 ${
                        item.active
                          ? "border-l-4 border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${item.active ? "text-blue-600" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-slate-200 px-6 py-5">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
                  <Bell className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Secure care updates</p>
                  <p className="mt-1 text-sm text-slate-600">Track bookings, records, and payments in one place.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-900/20 lg:hidden"
          aria-label="Close navigation backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-[#f5f7fb]/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((value) => !value)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Image
                src="/SevaLink-logo-r.png"
                alt="SevaLink"
                width={180}
                height={50}
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="hidden items-center gap-4 lg:flex">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                  Good morning, {userName}
                </h1>
                <p className="mt-1 text-sm text-slate-500">Here&apos;s your health activity overview</p>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:ml-auto">
              <button
                type="button"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-slate-50 sm:inline-flex"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                  {userName.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-slate-900">{userName}</p>
                  <p className="text-xs text-slate-500">Patient profile</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <section className="lg:hidden">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Good morning, {userName}</h1>
            <p className="mt-1 text-sm text-slate-500">Here&apos;s your health activity overview</p>
          </section>

          <section
            data-reveal
            className="reveal-on-scroll mt-6 rounded-3xl border border-blue-100 bg-[#eef5ff] p-5 shadow-[0_20px_50px_rgba(37,99,235,0.08)] sm:p-6"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Upcoming booking
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Nursing Visit
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                  Home care provider <span className="font-semibold text-slate-800">Ananya Sharma</span> will arrive for a scheduled visit.
                </p>

                <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                  <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Date</p>
                    <p className="mt-1 font-medium text-slate-900">12 Apr 2026</p>
                  </div>
                  <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Time</p>
                    <p className="mt-1 font-medium text-slate-900">10:30 AM - 11:30 AM</p>
                  </div>
                  <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Status</p>
                    <p className="mt-1 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Confirmed
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white p-4 shadow-sm lg:w-72">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Provider</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <Stethoscope className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-base font-semibold text-slate-700">
                    AS
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Ananya Sharma</p>
                    <p className="text-sm text-slate-500">Registered nurse</p>
                  </div>
                </div>
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Booking ID</span>
                    <span className="font-medium text-slate-900">SVL-20419</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Location</span>
                    <span className="font-medium text-slate-900">Home visit</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section data-reveal className="reveal-on-scroll mt-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">Quick Actions</h2>
                <p className="mt-1 text-sm text-slate-500">Shortcuts for the most common patient tasks.</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                const isBookService = action.label === "Book Service";

                return (
                  <button
                    key={action.label}
                    type="button"
                    onClick={() => isBookService && router.push("/homecare")}
                    className="group flex min-h-36 flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-6 text-center shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="mt-4 text-sm font-semibold text-slate-800">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section data-reveal className="reveal-on-scroll mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">Recent Activity</h2>
                <p className="mt-1 text-sm text-slate-500">The last three bookings on your account.</p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                View all bookings
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 divide-y divide-slate-100">
              {recentBookings.map((booking) => {
                const statusStyles =
                  booking.status === "Confirmed"
                    ? "bg-emerald-50 text-emerald-700"
                    : booking.status === "Pending"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-slate-100 text-slate-700";

                return (
                  <div key={booking.service} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{booking.service}</p>
                      <p className="mt-1 text-sm text-slate-500">{booking.date}</p>
                    </div>
                    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles}`}>
                      {booking.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}