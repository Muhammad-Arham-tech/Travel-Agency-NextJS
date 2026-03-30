import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumina Travel | Elevating the Art of Travel",
  description: "Curator of extraordinary, bespoke journeys for the discerning traveler. Explore luxury tours, exclusive destinations, and unparalleled experiences.",
  keywords: ["luxury travel", "bespoke tours", "exclusive vacations", "premium travel agency", "custom itineraries", "Lumina Travel"],
  openGraph: {
    title: "Lumina Travel | Elevating the Art of Travel",
    description: "Curator of extraordinary, bespoke journeys for the discerning traveler. Explore luxury tours, exclusive destinations, and unparalleled experiences.",
    url: "https://luminatravel.com",
    siteName: "Lumina Travel",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Lumina Travel Luxury Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Travel | Elevating the Art of Travel",
    description: "Curator of extraordinary, bespoke journeys for the discerning traveler.",
    images: ["https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1200"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
