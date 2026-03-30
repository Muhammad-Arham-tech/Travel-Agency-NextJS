import Link from "next/link";
import { Compass, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-950 text-gray-300 pt-16 pb-8 border-t border-primary-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 inline-flex">
              <Compass className="w-8 h-8 text-gold-500" />
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Lumina
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Curating extraordinary journeys for the modern luxury traveler. Experience the world&apos;s most breathtaking destinations with unparalleled service.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Youtube className="w-5 h-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-serif">Destinations</h3>
            <ul className="space-y-3">
              <li><Link href="/destinations#europe" className="hover:text-gold-500 transition-colors text-sm">Europe</Link></li>
              <li><Link href="/destinations#asia" className="hover:text-gold-500 transition-colors text-sm">Asia</Link></li>
              <li><Link href="/destinations#africa" className="hover:text-gold-500 transition-colors text-sm">Africa</Link></li>
              <li><Link href="/destinations#americas" className="hover:text-gold-500 transition-colors text-sm">The Americas</Link></li>
              <li><Link href="/destinations#oceania" className="hover:text-gold-500 transition-colors text-sm">Oceania</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-serif">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-gold-500 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/tours" className="hover:text-gold-500 transition-colors text-sm">Our Tours</Link></li>
              <li><Link href="/blog" className="hover:text-gold-500 transition-colors text-sm">Travel Blog</Link></li>
              <li><Link href="/contact" className="hover:text-gold-500 transition-colors text-sm">Contact</Link></li>
              <li><Link href="/reviews" className="hover:text-gold-500 transition-colors text-sm">Client Reviews</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-4 font-serif">Contact Us</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
                <span>123 Luxury Avenue, Suite 400<br/>New York, NY 10022</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-gold-500 shrink-0" />
                <span>03278047689</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                <span>arhamrehmani048@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Lumina Travel Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
