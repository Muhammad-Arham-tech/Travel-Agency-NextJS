"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const tours = [
  {
    id: "1",
    title: "Santorini Sunset Retreat",
    location: "Greece",
    duration: "7 Days",
    price: "$4,500",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    title: "Maldives Overwater Sanctuary",
    location: "Maldives",
    duration: "10 Days",
    price: "$8,200",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    title: "Alpine Luxury Expedition",
    location: "Swiss Alps",
    duration: "5 Days",
    price: "$5,100",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  },
};

export function FeaturedTours() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-primary-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-gold-500 font-serif text-lg tracking-wider uppercase mb-2">Exclusive Experiences</h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-primary-950 dark:text-white">Featured Journeys</h3>
          </div>
          <Button variant="outline" className="mt-6 md:mt-0 hidden md:inline-flex">
            View All Tours
          </Button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tours.map((tour) => (
            <motion.div key={tour.id} variants={itemVariants}>
              <Card className="h-full flex flex-col group">
                <div className="relative h-64 overflow-hidden">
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
                    {tour.title}
                  </h4>
                  
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-primary-800">
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">From </span>
                      <span className="text-lg font-bold text-primary-950 dark:text-white">{tour.price}</span>
                    </div>
                    <Button variant="ghost" className="text-gold-600 dark:text-gold-400 px-4">
                      Explore
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-10 text-center md:hidden">
          <Button variant="outline" className="w-full">
            View All Tours
          </Button>
        </div>
      </div>
    </section>
  );
}
