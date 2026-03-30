"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tours", href: "/tours" },
  { name: "Destinations", href: "/destinations" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarBg = isScrolled
    ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:bg-primary-950/90 dark:border-primary-900"
    : "bg-transparent";

  const textColor = isScrolled || mobileMenuOpen
    ? "text-primary-950 dark:text-white"
    : "text-white";

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", navbarBg)}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50 relative group">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
          >
            <Compass className={cn("w-8 h-8 text-gold-500", !isScrolled && !mobileMenuOpen ? "text-gold-300" : "")} />
          </motion.div>
          <span className={cn("font-serif text-2xl font-bold tracking-tight", textColor)}>
            Lumina
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold-500",
                pathname === link.href ? "text-gold-500" : textColor
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg focus:ring-2 focus:ring-offset-2 focus:ring-gold-500",
              isScrolled
                ? "bg-primary-950 text-white hover:bg-primary-900 dark:bg-gold-500 dark:hover:bg-gold-600"
                : "bg-white text-primary-950 hover:bg-gray-100"
            )}
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={cn("md:hidden z-50 relative p-2 -mr-2", textColor)}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-primary-950 pt-24 px-4 pb-8 flex flex-col items-center gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-2xl font-serif font-medium transition-colors hover:text-gold-500",
                  pathname === link.href ? "text-gold-500" : "text-primary-950 dark:text-white"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 px-8 py-3 rounded-full bg-gold-500 text-white text-lg font-semibold transition-colors hover:bg-gold-600 shadow-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
