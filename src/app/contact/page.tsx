"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="container mx-auto px-4 mb-16 text-center max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif font-bold text-primary-950 dark:text-white mb-6"
        >
          Let&apos;s Plan Your Journey
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 dark:text-gray-300"
        >
          Our travel advisors are ready to craft a bespoke itinerary tailored perfectly to your desires. Reach out to start the conversation.
        </motion.p>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Information */}
          <div className="w-full lg:w-1/3 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-primary-950 text-white p-8 rounded-2xl shadow-xl"
            >
              <h3 className="text-2xl font-serif font-bold mb-6 text-gold-500">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <MapPin className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Our Office</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      123 Luxury Avenue, Suite 400<br/>
                      New York, NY 10022<br/>
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <Phone className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Phone</h4>
                    <p className="text-gray-300 text-sm">
                      03278047689<br/>
                      Mon-Fri: 9am - 8pm EST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <Mail className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Email</h4>
                    <p className="text-gray-300 text-sm">
                      arhamrehmani048@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/20">
                <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white border-none gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-gray-50 dark:bg-primary-900/50 p-8 md:p-10 rounded-2xl border border-gray-100 dark:border-primary-800">
              <h2 className="text-2xl font-serif font-bold text-primary-950 dark:text-white mb-6">Send us a Message</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">Interested Destination (Optional)</label>
                  <select defaultValue="" className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow appearance-none">
                    <option value="" disabled>Select a region...</option>
                    <option value="europe">Europe</option>
                    <option value="asia">Asia</option>
                    <option value="africa">Africa</option>
                    <option value="americas">The Americas</option>
                    <option value="oceania">Oceania</option>
                    <option value="undecided">Not sure yet</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary-900 dark:text-gray-300">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full bg-white dark:bg-primary-950 border border-gray-200 dark:border-primary-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold-500 outline-none text-primary-950 dark:text-white transition-shadow resize-none"
                    placeholder="Tell us about your dream vacation, preferences, and any specific requirements..."
                  ></textarea>
                </div>

                <Button size="lg" className="w-full md:w-auto px-8 gap-2 h-14 text-base">
                  Send Message
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>
            
            {/* Embedded Google Map */}
            <div className="mt-8 h-64 rounded-2xl overflow-hidden shadow-sm border border-gray-200 dark:border-primary-800 relative bg-gray-100 dark:bg-primary-900">
              <iframe
                title="Lumina Travel Agency Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.66986503926!2d-74.11976373946229!3d40.69748807530869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1713291242337!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 z-10"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
