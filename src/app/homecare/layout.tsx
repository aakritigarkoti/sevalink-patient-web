import { BookingProvider } from "@/contexts/BookingContext";

export default function HomecareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-[#f5f7fb]">
        {children}
      </div>
    </BookingProvider>
  );
}
