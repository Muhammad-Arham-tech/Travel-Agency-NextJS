"use client";

import { use } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Star, Users, Check, Calendar, Info, Share2, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Mock data for the tour
const TOUR_DATA = {
  id: "1",
  title: "Santorini Sunset Retreat",
  location: "Santorini, Greece",
  duration: "7 Days / 6 Nights",
  price: 4500,
  rating: 4.9,
  reviews: 128,
  groupSize: "Up to 8 people",
  description: "Experience the ultimate romantic getaway in the jewel of the Aegean. This exclusive retreat combines luxury accommodation in traditional cave suites with private yacht excursions, wine tasting at sunset, and curated culinary experiences overlooking the iconic caldera.",
  images: [
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2070",
    "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000",
  ],
  included: [
    "6 nights in a Luxury Cave Suite",
    "Daily a la carte breakfast",
    "Private airport transfers",
    "Sunset catamaran cruise with dinner",
    "Wine tasting tour at 3 local vineyards",
    "Private photographer for 2 hours",
  ],
  itinerary: [
    { day: "Day 1", title: "Arrival & Welcome", desc: "Private VIP transfer from the airport to your luxury caldera suite. Evening welcome dinner perched on the cliffs." },
    { day: "Day 2", title: "Oia Exploration", desc: "Guided walking tour of Oia's iconic blue domes. Afternoon at leisure to enjoy your private infinity pool." },
    { day: "Day 3", title: "Aegean Sailing", desc: "Full-day private catamaran cruise to the volcanic islands, hot springs, and Red Beach. Includes bespoke lunch on board." },
    { day: "Day 4", title: "Taste of Santorini", desc: "Exclusive wine tasting experience visiting three historic wineries, culminating in a sunset tasting menu." },
    { day: "Day 5", title: "Hidden Gems", desc: "Explore the ancient ruins of Akrotiri and the traditional village of Megalochori with a private historian." },
    { day: "Day 6", title: "Farewell Romance", desc: "Final day at leisure for spa treatments. Private cabana dinner on the beach to celebrate your journey." },
    { day: "Day 7", title: "Departure", desc: "Champagne breakfast and private transfer to the airport or port for your onward journey." },
  ]
};

export default function TourDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Resolve params to satisfy Next.js page props
  use(params);
  
  // In a real app, we would fetch the specific tour data using resolvedParams.id
  const tour = TOUR_DATA;

  return (
    <main className="pt-24 pb-20 min-h-screen bg-white dark:bg-black">
      {/* Image Gallery Hero */}
      <div className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[50vh] min-h-[400px] md:h-[60vh] rounded-3xl overflow-hidden">
          <div className="col-span-1 md:col-span-2 lg:col-span-3 relative h-full">
            <Image 
              src={tour.images[0]} 
              alt={tour.title} 
              fill 
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 col-span-1 lg:col-span-1 h-full">
            <div className="relative h-1/2 rounded-2xl overflow-hidden">
              <Image src={tour.images[1]} alt={`${tour.title} detail view`} fill className="object-cover" />
            </div>
            <div className="relative h-1/2 rounded-2xl overflow-hidden">
              <Image src={tour.images[2]} alt={`${tour.title} activity view`} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors">
                <span className="text-white font-semibold text-lg flex items-center gap-2">
                  View All Images (12)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-gray-100 dark:border-primary-900 pb-8">
          <div>
            <div className="flex gap-2 mb-3">
              <span className="bg-gold-50 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                Luxury Retreat
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-950 dark:text-white mb-4">
              {tour.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-1.5 font-medium">
                <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
                <span className="text-primary-950 dark:text-white">{tour.rating}</span>
                <span className="text-gray-400">({tour.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-5 h-5 text-gold-500" />
                <span>{tour.location}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
            <Button variant="outline" className="flex-1 md:flex-none gap-2">
              <Share2 className="w-4 h-4" /> Share
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none gap-2">
              <Heart className="w-4 h-4" /> Save
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="w-full lg:w-2/3 space-y-12">
            {/* Quick Info Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 dark:bg-primary-900 p-6 rounded-2xl">
              <div className="flex flex-col gap-1 border-r border-gray-200 dark:border-primary-800">
                <span className="text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">Duration</span>
                <div className="flex items-center gap-2 font-medium text-primary-950 dark:text-white">
                  <Clock className="w-4 h-4 text-gold-500" /> {tour.duration}
                </div>
              </div>
              <div className="flex flex-col gap-1 border-r border-gray-200 dark:border-primary-800 pl-4 md:pl-0">
                <span className="text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">Group Size</span>
                <div className="flex items-center gap-2 font-medium text-primary-950 dark:text-white">
                  <Users className="w-4 h-4 text-gold-500" /> {tour.groupSize}
                </div>
              </div>
              <div className="flex flex-col gap-1 md:border-r border-gray-200 dark:border-primary-800 pt-4 md:pt-0">
                <span className="text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">Tour Type</span>
                <div className="flex items-center gap-2 font-medium text-primary-950 dark:text-white">
                  <Info className="w-4 h-4 text-gold-500" /> Private
                </div>
              </div>
              <div className="flex flex-col gap-1 pl-4 md:pl-0 pt-4 md:pt-0">
                <span className="text-gray-500 dark:text-gray-400 text-xs uppercase font-semibold">Language</span>
                <div className="flex items-center gap-2 font-medium text-primary-950 dark:text-white">
                  <span className="w-4 h-4 text-gold-500 flex items-center justify-center text-xs font-bold font-serif">EN</span> English
                </div>
              </div>
            </div>

            {/* Overview */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-primary-950 dark:text-white mb-4">Tour Overview</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                {tour.description}
              </p>
            </section>

            {/* What's Included */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-primary-950 dark:text-white mb-6">What&apos;s Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.included.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-gold-50 dark:bg-gold-900/20 p-1.5 rounded-full mt-0.5">
                      <Check className="w-4 h-4 text-gold-500" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Itinerary */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-primary-950 dark:text-white mb-8">Detailed Itinerary</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 dark:before:via-primary-800 before:to-transparent">
                {tour.itinerary.map((day, idx) => (
                  <div key={idx} className="relative flex items-start md:justify-center">
                    {/* Circle marker */}
                    <div className="absolute left-0 md:left-1/2 w-5 h-5 rounded-full bg-white dark:bg-black border-4 border-gold-500 shadow-md md:-translate-x-1/2 z-10" />
                    
                    {/* Content Box */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className={`w-full ml-10 md:ml-0 md:w-5/12 ${idx % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}
                    >
                      <div className="bg-white dark:bg-primary-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-primary-800">
                        <span className="text-gold-500 font-semibold mb-1 block uppercase tracking-wider text-sm">{day.day}</span>
                        <h3 className="text-xl font-bold font-serif text-primary-950 dark:text-white mb-2">{day.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{day.desc}</p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar / Booking Form */}
          <aside className="w-full lg:w-1/3">
            <div className="sticky top-28 bg-white dark:bg-primary-900 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-primary-800 p-6 md:p-8">
              <div className="mb-6 pb-6 border-b border-gray-100 dark:border-primary-800">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-serif font-bold text-primary-950 dark:text-white">${tour.price}</span>
                  <span className="text-gray-500 dark:text-gray-400">/ person</span>
                </div>
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">✨ Highly requested: 12 bookings today</p>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-primary-900 dark:text-gray-300 mb-2">Select Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="date" 
                      className="w-full bg-gray-50 dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary-900 dark:text-gray-300 mb-2">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select className="w-full bg-gray-50 dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white appearance-none">
                      <option>2 Adults</option>
                      <option>1 Adult</option>
                      <option>2 Adults, 1 Child</option>
                      <option>2 Adults, 2 Children</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex justify-between text-gray-600 dark:text-gray-300 mb-3">
                    <span>${tour.price} x 2 Adults</span>
                    <span>${tour.price * 2}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-300 mb-3">
                    <span>Taxes & Fees</span>
                    <span>$120</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-primary-950 dark:text-white pt-4 border-t border-gray-200 dark:border-primary-800">
                    <span>Total</span>
                    <span>${(tour.price * 2) + 120}</span>
                  </div>
                </div>

                <Button size="lg" className="w-full h-14 mt-4 text-lg">
                  Request to Book
                </Button>
                
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                  You won&apos;t be charged yet.
                </p>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
