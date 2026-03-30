"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Target, Heart, Globe } from "lucide-react";

const TEAM = [
  { name: "Elena Rodriguez", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" },
  { name: "James Chen", role: "Head of Experiences", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600" },
  { name: "Sarah Al-Fayed", role: "Lead Travel Designer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600" },
  { name: "Marcus Thorne", role: "Director of Concierge", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600" }
];

const VALUES = [
  { icon: <Award />, title: "Excellence", desc: "We accept nothing less than perfection in every detail of your journey." },
  { icon: <Target />, title: "Personalization", desc: "Every itinerary is uniquely crafted to match your distinct preferences." },
  { icon: <Heart />, title: "Passion", desc: "Our deep love for travel drives us to uncover the world's hidden gems." },
  { icon: <Globe />, title: "Sustainability", desc: "We partner with eco-conscious properties spanning the globe." },
];

export default function AboutPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-24">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-950 dark:text-white mb-6 leading-tight">
              Redefining <span className="text-gold-500">Luxury</span> Travel
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Founded in 2015, Lumina Travel was born from a singular vision: to curate travel experiences that transcend the ordinary. We believe that true luxury is found in the details, in access to the inaccessible, and in moments that take your breath away.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Our team of expert travel designers spans the globe, continuously seeking out the most extraordinary properties, exclusive experiences, and passionate local guides to ensure your journey is nothing short of transformative.
            </p>
            <div className="flex gap-8">
              <div>
                <span className="block text-3xl font-bold font-serif text-primary-950 dark:text-white">10+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Years Exp.</span>
              </div>
              <div>
                <span className="block text-3xl font-bold font-serif text-primary-950 dark:text-white">50k+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Happy Clients</span>
              </div>
              <div>
                <span className="block text-3xl font-bold font-serif text-primary-950 dark:text-white">120+</span>
                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Destinations</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000" 
                alt="Travel map and planning" 
                fill 
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 dark:bg-primary-950/30 py-24 mb-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-950 dark:text-white mb-4">Our Philosophy</h2>
            <p className="text-gray-600 dark:text-gray-400">The principles that guide us in crafting your perfect journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((val, idx) => (
              <motion.div 
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-primary-900 p-8 rounded-2xl shadow-sm text-center border border-gray-100 dark:border-primary-800"
              >
                <div className="w-16 h-16 mx-auto bg-gold-50 dark:bg-gold-900/20 text-gold-500 flex items-center justify-center rounded-full mb-6">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold font-serif text-primary-950 dark:text-white mb-3">{val.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-950 dark:text-white mb-4">Meet The Experts</h2>
          <p className="text-gray-600 dark:text-gray-400">The passionate individuals behind your extraordinary experiences.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, idx) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group text-center"
            >
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 shadow-lg">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-bold font-serif text-primary-950 dark:text-white mb-1">{member.name}</h3>
              <p className="text-gold-600 dark:text-gold-400 font-medium text-sm uppercase tracking-wider">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
