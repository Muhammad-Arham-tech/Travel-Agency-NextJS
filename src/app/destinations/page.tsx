"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DESTINATIONS = [
  {
    region: "Europe",
    description: "From sun-drenched Mediterranean coastlines to historic Alpine villages.",
    locations: [
      { name: "Santorini, Greece", image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=600", count: 12 },
      { name: "Amalfi Coast, Italy", image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=600", count: 8 },
      { name: "Swiss Alps", image: "https://images.unsplash.com/photo-1531366936337-7c912a458b27?auto=format&fit=crop&q=80&w=600", count: 5 },
    ]
  },
  {
    region: "Asia",
    description: "Immerse yourself in ancient traditions, futuristic cities, and pristine beaches.",
    locations: [
      { name: "Kyoto, Japan", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600", count: 14 },
      { name: "Maldives", image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=600", count: 9 },
      { name: "Bali, Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600", count: 11 },
    ]
  },
  {
    region: "Africa",
    description: "Experience the thrill of the wild and the absolute luxury of exclusive lodges.",
    locations: [
      { name: "Serengeti, Tanzania", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=600", count: 6 },
      { name: "Cape Town, SA", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&q=80&w=600", count: 8 },
      { name: "Marrakech, Morocco", image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=600", count: 7 },
    ]
  }
];

export default function DestinationsPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-black">
      {/* Header */}
      <div className="container mx-auto px-4 mb-16 text-center max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-serif font-bold text-primary-950 dark:text-white mb-6"
        >
          Iconic Destinations
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 dark:text-gray-300"
        >
          Explore our handpicked collection of the world&apos;s most beautiful, coveted, and culturally rich locations designed for the luxury traveler.
        </motion.p>
      </div>

      <div className="container mx-auto px-4 space-y-20">
        {DESTINATIONS.map((regionData, regionIdx) => (
          <section key={regionData.region}>
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 dark:border-primary-800 pb-4">
              <div className="max-w-xl">
                <h2 className="text-3xl font-serif font-bold text-primary-950 dark:text-white mb-2" id={regionData.region.toLowerCase()}>
                  {regionData.region}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{regionData.description}</p>
              </div>
              <Link href="/tours" className="hidden md:flex items-center gap-2 text-gold-600 hover:text-gold-500 font-semibold mt-4 transition-colors">
                View all in {regionData.region} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionData.locations.map((loc, idx) => (
                <motion.div 
                  key={loc.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link href={`/tours?destination=${loc.name}`} className="group block relative h-80 rounded-2xl overflow-hidden">
                    <Image 
                      src={loc.image} 
                      alt={loc.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-white mb-1">{loc.name}</h3>
                        <p className="text-gold-300 text-sm font-medium">{loc.count} Tours Available</p>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            <Link href="/tours" className="md:hidden flex items-center justify-center gap-2 text-gold-600 hover:text-gold-500 font-semibold mt-6 transition-colors">
              View all in {regionData.region} <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        ))}
      </div>
    </main>
  );
}
