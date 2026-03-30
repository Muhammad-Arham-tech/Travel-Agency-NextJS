"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2 Adults, 0 Children");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination) params.append("search", destination);
    if (date) params.append("date", date);
    if (guests) params.append("guests", guests);
    router.push(`/tours?${params.toString()}`);
  };
  return (
    <section className="relative h-screen min-h-[600px] max-h-[1000px] flex items-center justify-center overflow-hidden">
      {/* Background Image / Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-primary-950/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center mt-16">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gold-300 font-serif text-lg md:text-xl mb-4 tracking-wider uppercase"
        >
          Elevate Your Journey
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold max-w-4xl leading-tight mb-6"
        >
          Discover The World&apos;s Most <span className="text-gold-300">Magnificent</span> Destinations
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-200 max-w-2xl mb-12"
        >
          Curated luxury travel experiences designed for the distinctive traveler. Unforgettable memories await.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="w-full max-w-5xl bg-white/95 backdrop-blur-md dark:bg-primary-950/95 p-4 md:p-6 rounded-2xl shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="text-left space-y-2">
              <label className="text-sm font-semibold text-primary-900 dark:text-gray-300 ml-1">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-primary-900 border-none rounded-xl pl-10 pr-4 py-3 h-12 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white"
                />
              </div>
            </div>

            <div className="text-left space-y-2">
              <label className="text-sm font-semibold text-primary-900 dark:text-gray-300 ml-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-primary-900 border-none rounded-xl pl-10 pr-4 py-3 h-12 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-gray-300"
                />
              </div>
            </div>

            <div className="text-left space-y-2">
              <label className="text-sm font-semibold text-primary-900 dark:text-gray-300 ml-1">Guests</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
                <select 
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-primary-900 border-none rounded-xl pl-10 pr-4 py-3 h-12 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-gray-300 appearance-none">
                  <option>2 Adults, 0 Children</option>
                  <option>1 Adult, 0 Children</option>
                  <option>2 Adults, 1 Child</option>
                  <option>2 Adults, 2 Children</option>
                </select>
              </div>
            </div>

            <Button size="lg" onClick={handleSearch} className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-white gap-2">
              <Search className="w-5 h-5" />
              Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
