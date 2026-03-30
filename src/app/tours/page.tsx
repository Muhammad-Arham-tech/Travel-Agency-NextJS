"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, MapPin, Clock, Star, Filter } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Mock Data
const ALL_TOURS = [
  {
    id: "1",
    title: "Santorini Sunset Retreat",
    location: "Greece",
    duration: "7 Days",
    price: "$4,500",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=800",
    category: "Romantic",
  },
  {
    id: "2",
    title: "Maldives Overwater Sanctuary",
    location: "Maldives",
    duration: "10 Days",
    price: "$8,200",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800",
    category: "Beach",
  },
  {
    id: "3",
    title: "Alpine Luxury Expedition",
    location: "Swiss Alps",
    duration: "5 Days",
    price: "$5,100",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    category: "Adventure",
  },
  {
    id: "4",
    title: "Kyoto Cultural Immersion",
    location: "Japan",
    duration: "12 Days",
    price: "$6,800",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
    category: "Cultural",
  },
  {
    id: "5",
    title: "Serengeti Private Safari",
    location: "Tanzania",
    duration: "8 Days",
    price: "$9,500",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800",
    category: "Adventure",
  },
  {
    id: "6",
    title: "Amalfi Coast Yacht Journey",
    location: "Italy",
    duration: "7 Days",
    price: "$7,200",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800",
    category: "Luxury",
  },
];

const CATEGORIES = ["All", "Romantic", "Beach", "Adventure", "Cultural", "Luxury"];
const REGIONS = ["Europe", "Asia", "Africa", "Americas", "Oceania"];

function ToursContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  useEffect(() => {
    const search = searchParams.get("search");
    if (search) {
      setSearchQuery(search);
    }
  }, [searchParams]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredTours = ALL_TOURS.filter((tour) => {
    const matchesCategory = activeCategory === "All" || tour.category === activeCategory;
    const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tour.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-black">
      {/* Page Header */}
      <div className="bg-primary-950 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Curated Journeys</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Discover our collection of exclusive tours designed to immerse you in the world&apos;s most extraordinary destinations.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold font-serif text-primary-950 dark:text-white">Filters</h2>
            <Button variant="outline" size="sm" onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}>
              <Filter className="w-4 h-4 mr-2" />
              Toggle Filters
            </Button>
          </div>

          {/* Sidebar / Filters */}
          <aside className={`w-full lg:w-1/4 space-y-8 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            {/* Search */}
            <div className="bg-white dark:bg-primary-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-primary-800">
              <h3 className="font-semibold text-lg mb-4 text-primary-950 dark:text-white">Search Tours</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Destination or keyword" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-gold-500 outline-none dark:text-white"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white dark:bg-primary-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-primary-800">
              <h3 className="font-semibold text-lg mb-4 text-primary-950 dark:text-white">Experience Type</h3>
              <div className="space-y-2">
                {CATEGORIES.map((category) => (
                  <label key={category} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category"
                      checked={activeCategory === category}
                      onChange={() => setActiveCategory(category)}
                      className="w-4 h-4 text-gold-500 focus:ring-gold-500 border-gray-300"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gold-500 transition-colors">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Regions */}
            <div className="bg-white dark:bg-primary-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-primary-800">
              <h3 className="font-semibold text-lg mb-4 text-primary-950 dark:text-white">Regions</h3>
              <div className="space-y-2">
                {REGIONS.map((region) => (
                  <label key={region} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 text-gold-500 rounded border-gray-300 focus:ring-gold-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-gold-500 transition-colors">
                      {region}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
            <div className="bg-white dark:bg-primary-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-primary-800">
              <h3 className="font-semibold text-lg mb-4 text-primary-950 dark:text-white">Price Range</h3>
              <input type="range" min="1000" max="15000" className="w-full accent-gold-500" />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                <span>$1,000</span>
                <span>$15,000+</span>
              </div>
            </div>
          </aside>

          {/* Main Content - Grid */}
          <div className="w-full lg:w-3/4">
            <div className="mb-6 flex justify-between items-center bg-white dark:bg-primary-900 p-4 rounded-xl border border-gray-100 dark:border-primary-800">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Found <span className="font-semibold text-primary-950 dark:text-white">{filteredTours.length}</span> tours
              </span>
              <select className="bg-transparent text-sm border-none focus:ring-0 cursor-pointer dark:text-white outline-none">
                <option>Sort by: Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Duration: Short to Long</option>
              </select>
            </div>

            {filteredTours.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredTours.map((tour, idx) => (
                  <motion.div 
                    key={tour.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    <Card className="h-full flex flex-col group">
                      <div className="relative h-56 overflow-hidden">
                        <Image 
                          src={tour.image} 
                          alt={tour.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm dark:bg-primary-950/90 px-3 py-1.5 rounded-full flex items-center gap-1">
                          <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
                          <span className="text-sm font-semibold text-primary-950 dark:text-white">{tour.rating}</span>
                        </div>
                        <div className="absolute top-4 left-4 bg-gold-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {tour.category}
                        </div>
                      </div>
                      
                      <CardContent className="flex-1 flex flex-col pt-6 pb-6 px-6">
                        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-gold-500" />
                            <span>{tour.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-gold-500" />
                            <span>{tour.duration}</span>
                          </div>
                        </div>
                        
                        <h4 className="text-xl font-serif font-bold text-primary-950 dark:text-white mb-4 group-hover:text-gold-500 transition-colors">
                          <a href={`/tours/${tour.id}`}>
                            {tour.title}
                          </a>
                        </h4>
                        
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-primary-800">
                          <div>
                            <span className="text-sm text-gray-500 dark:text-gray-400">From </span>
                            <span className="text-lg font-bold text-primary-950 dark:text-white">{tour.price}</span>
                          </div>
                          <a href={`/tours/${tour.id}`} className="inline-flex items-center justify-center rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border-2 border-gold-500 text-gold-600 hover:bg-gold-50 focus:ring-gold-500 h-9 px-4 text-xs">
                            View Details
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-primary-900 rounded-2xl p-12 text-center border border-gray-100 dark:border-primary-800">
                <p className="text-lg text-gray-500 dark:text-gray-400">No tours found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ToursPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-black flex items-center justify-center"><div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <ToursContent />
    </Suspense>
  );
}
