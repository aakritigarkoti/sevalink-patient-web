import { BookingProvider } from "@/contexts/BookingContext";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function HomecareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingProvider>
      <div className={`${poppins.className} min-h-screen bg-muted/40 text-foreground`}>{children}</div>
    </BookingProvider>
  );
}
