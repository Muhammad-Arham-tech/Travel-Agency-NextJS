"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    id: "1",
    title: "10 Hidden Gems in the Greek Islands",
    excerpt: "Discover secluded beaches and traditional villages away from the summer crowds in the sparkling Aegean Sea.",
    category: "Destinations",
    date: "May 15, 2024",
    author: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    title: "The Ultimate Guide to Sustainable Safari Luxury",
    excerpt: "How to experience the thrill of the African wilderness while supporting local conservation efforts.",
    category: "Travel Tips",
    date: "June 2, 2024",
    author: "James Chen",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    title: "Culinary Journey Through Tuscany",
    excerpt: "A week-long itinerary designed for food lovers wanting to explore Italy's most famous gastronomic region.",
    category: "Food & Wine",
    date: "July 12, 2024",
    author: "Sarah Al-Fayed",
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "4",
    title: "What to Pack for a Maldives Resort",
    excerpt: "Your essential packing list for a week of pure relaxation in an overwater villa.",
    category: "Travel Tips",
    date: "August 5, 2024",
    author: "Marcus Thorne",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "5",
    title: "Experiencing the Cherry Blossoms in Kyoto",
    excerpt: "Planning the perfect springtime trip to Japan to witness the magical sakura season.",
    category: "Destinations",
    date: "September 18, 2024",
    author: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "6",
    title: "Top 5 Luxury Ski Chalets in the Alps",
    excerpt: "Elevate your winter holiday with these exclusive properties featuring private chefs and helipads.",
    category: "Luxury Stays",
    date: "October 30, 2024",
    author: "James Chen",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  }
];

export default function BlogPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-black">
      {/* Header */}
      <div className="bg-primary-950 text-white py-16 mb-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4"
          >
            Lumina Journal
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-300 max-w-2xl mx-auto text-lg"
          >
            Travel inspiration, expert guides, and stories from our travels across the globe.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Categories / Filter placeholder */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {["All", "Destinations", "Travel Tips", "Food & Wine", "Luxury Stays"].map((cat) => (
            <button 
              key={cat}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                cat === "All" 
                  ? "bg-gold-500 text-white" 
                  : "bg-white dark:bg-primary-900 border border-gray-200 dark:border-primary-800 text-gray-600 dark:text-gray-300 hover:border-gold-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-primary-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-primary-800 flex flex-col h-full group"
            >
              <Link href={`/blog/${post.id}`} className="block relative h-60 overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-primary-950/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-950 dark:text-white">
                  {post.category}
                </div>
              </Link>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h2 className="text-xl font-serif font-bold text-primary-950 dark:text-white mb-3 group-hover:text-gold-500 transition-colors">
                  <Link href={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h2>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-1">
                  {post.excerpt}
                </p>
                
                <Link 
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-gold-600 dark:text-gold-400 font-semibold text-sm hover:text-gold-500 transition-colors mt-auto"
                >
                  Read Article <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pagination placeholder */}
        <div className="mt-16 flex justify-center gap-2">
          <button className="w-10 h-10 rounded-full bg-gold-500 text-white font-semibold flex items-center justify-center">1</button>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-primary-900 border border-gray-200 dark:border-primary-800 text-primary-950 dark:text-white font-semibold flex items-center justify-center hover:bg-gray-50 dark:hover:bg-primary-800 transition-colors">2</button>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-primary-900 border border-gray-200 dark:border-primary-800 text-primary-950 dark:text-white font-semibold flex items-center justify-center hover:bg-gray-50 dark:hover:bg-primary-800 transition-colors">3</button>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-primary-900 border border-gray-200 dark:border-primary-800 text-primary-950 dark:text-white font-semibold flex items-center justify-center hover:bg-gray-50 dark:hover:bg-primary-800 transition-colors">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
