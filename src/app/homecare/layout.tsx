import { BookingProvider } from "@/contexts/BookingContext";

export default function HomecareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-muted/40 text-foreground">{children}</div>
    </BookingProvider>
  );
}
