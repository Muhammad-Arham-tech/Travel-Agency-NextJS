"use client";

import { motion } from "framer-motion";
import { Star, Shield, Award, Globe } from "lucide-react";

const features = [
  {
    icon: <Globe className="w-8 h-8 text-gold-500" />,
    title: "Global Expertise",
    description: "Curated experiences across 100+ luxury destinations worldwide.",
  },
  {
    icon: <Award className="w-8 h-8 text-gold-500" />,
    title: "Award-Winning Service",
    description: "Multi-time winner of the World Travel Awards for luxury hospitality.",
  },
  {
    icon: <Shield className="w-8 h-8 text-gold-500" />,
    title: "Secure & Private",
    description: "Your journeys are planned with utmost privacy and tailored security.",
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
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  },
};

export function TrustSignals() {
  return (
    <section className="py-24 bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        {/* Features Row */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants} className="text-center p-6 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gold-50 md:bg-transparent dark:bg-primary-900/30 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-serif font-bold text-primary-950 dark:text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial Banner */}
        <div className="max-w-4xl mx-auto text-center border-t border-b border-gray-100 dark:border-primary-900 py-16">
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-6 h-6 text-gold-500 fill-gold-500" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-4xl font-serif italic text-primary-950 dark:text-gray-200 mb-8 leading-relaxed">
            &quot;Lumina Travel transformed our anniversary trip into an experience we never thought possible. Every detail was meticulously flawlessly executed.&quot;
          </blockquote>
          <div className="font-semibold text-lg text-gold-600 dark:text-gold-400">
            — Eleanor & James, New York
          </div>
        </div>
      </div>
    </section>
  );
}
