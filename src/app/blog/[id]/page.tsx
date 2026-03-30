"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react";

// In a real application, you would fetch the blog post from an API or database.
// Reusing mock data for demonstration.
const BLOG_POSTS = [
  {
    id: "1",
    title: "10 Hidden Gems in the Greek Islands",
    excerpt: "Discover secluded beaches and traditional villages away from the summer crowds in the sparkling Aegean Sea.",
    content: `
      <p>The Greek Islands have long been synonymous with idyllic summer getaways, often defined by the iconic blue domes of Santorini and the vibrant nightlife of Mykonos. However, beyond these popular destinations lies a treasure trove of lesser-known islands that offer an equally—if not more—authentic and serene Greek experience.</p>
      
      <h3>1. Folegandros: The Untouched Beauty</h3>
      <p>Nestled between Sikinos and Milos, Folegandros remains largely off the radar for mass tourism. Its rugged landscape, dramatic cliffs, and the charming Chora—perched 200 meters above the sea—make it a breathtaking retreat. The island’s relaxed pace is perfect for taking long walks along ancient donkey paths that lead to secluded coves where the water is astoundingly clear.</p>

      <h3>2. Koufonisia: The Caribbean of Greece</h3>
      <p>Comprising two main islets, Ano (Upper) and Kato (Lower) Koufonisi, this destination is famous for its mesmerizing turquoise waters and golden sandy beaches. With minimal car traffic, getting around Ano Koufonisi usually means walking or cycling. Spend your days hopping from one pristine beach to another, ending with fresh seafood at a local taverna right by the water.</p>

      <h3>3. Amorgos: The Island of Deep Blue</h3>
      <p>Made famous by Luc Besson's film "The Big Blue," Amorgos features a dramatic topography that drops steeply into the deep blue Aegean. The island's highlight is the Monastery of Hozoviotissa, miraculously clinging to a cliff face 300 meters above the sea. Beyond its spiritual sites, Amorgos boasts wild, untamed beauty and a rich botanical heritage.</p>

      <p>Exploring these hidden gems allows you to step back in time, experience genuine Greek philanthropy, and find your own slice of paradise away from the summer crowds.</p>
    `,
    category: "Destinations",
    date: "May 15, 2024",
    author: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "2",
    title: "The Ultimate Guide to Sustainable Safari Luxury",
    excerpt: "How to experience the thrill of the African wilderness while supporting local conservation efforts.",
    content: `<p>Sustainable luxury is the new standard in African safaris. You no longer have to sacrifice comfort to be environmentally conscious. Today's top eco-lodges are redefining what it means to be 'off the grid', offering incredible wildlife experiences while leaving a minimal footprint.</p><p>These pioneering lodges utilize solar power, advanced water recycling systems, and locally sourced materials for construction. Furthermore, a percentage of your stay directly funds anti-poaching units, wildlife veterinary care, and essential community projects like schools and clean water initiatives. When you choose a sustainable safari, your trip directly contributes to the preservation of the landscape and its magnificent inhabitants.</p>`,
    category: "Travel Tips",
    date: "June 2, 2024",
    author: "James Chen",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "3",
    title: "Culinary Journey Through Tuscany",
    excerpt: "A week-long itinerary designed for food lovers wanting to explore Italy's most famous gastronomic region.",
    content: `<p>Tuscany is a region that speaks directly to the soul—and the stomach. This itinerary takes you beyond the standard tourist menus, diving deep into the heart of Italian culinary tradition.</p><p>We start in Florence, exploring the bustling Mercato Centrale before taking a private pasta-making masterclass. Over the week, we'll venture into the Chianti countryside for exclusive wine tastings, hunt for truffles with local dogs in San Miniato, and learn the secrets of authentic pecorino cheese in Pienza. The climax is an unforgettable multi-course dinner under the stars at a historic Renaissance villa.</p>`,
    category: "Food & Wine",
    date: "July 12, 2024",
    author: "Sarah Al-Fayed",
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "4",
    title: "What to Pack for a Maldives Resort",
    excerpt: "Your essential packing list for a week of pure relaxation in an overwater villa.",
    content: `<p>Packing for a luxury Maldivian resort requires a careful balance. The key is "barefoot luxury"—you'll be leaving your heels and suits at home, opting instead for elegant, breathable fabrics.</p><p>Your suitcase should prioritize high-quality swimwear, several light linen cover-ups, and polarized sunglasses. Don't forget a rash guard for continuous snorkeling sessions over the house reef. While most high-end resorts provide premium toiletries, bringing a reef-safe, high-SPF sunscreen is non-negotiable to protect both your skin and the delicate coral ecosystems surrounding your villa.</p>`,
    category: "Travel Tips",
    date: "August 5, 2024",
    author: "Marcus Thorne",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "5",
    title: "Experiencing the Cherry Blossoms in Kyoto",
    excerpt: "Planning the perfect springtime trip to Japan to witness the magical sakura season.",
    content: `<p>The sakura season in Kyoto is a mesmerizing experience, transforming the ancient capital into a soft pink wonderland. However, timing is everything, as the blossoms are notoriously fleeting, often only lasting a week at their peak.</p><p>To avoid the biggest crowds, our strategy involves early morning visits to iconic spots like the Philosopher's Path and the Maruyama Park. The experience is truly elevated by partaking in a private traditional tea ceremony beneath a weeping cherry tree, followed by a 'hanami' (flower viewing) evening picnic illuminated by paper lanterns along the Shirakawa Canal.</p>`,
    category: "Destinations",
    date: "September 18, 2024",
    author: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: "6",
    title: "Top 5 Luxury Ski Chalets in the Alps",
    excerpt: "Elevate your winter holiday with these exclusive properties featuring private chefs and helipads.",
    content: `<p>For those seeking the pinnacle of winter luxury, a standard hotel suite simply won't suffice. The modern ultra-luxury chalet in the European Alps is a destination unto itself.</p><p>These properties—located in elite resorts like Courchevel 1850, Zermatt, and Verbier—offer staggering amenities. We're talking about private indoor swimming pools, state-of-the-art cinema rooms, and dedicated teams including Michelin-trained chefs, sommeliers, and chauffeurs. From ski-in/ski-out access to private heli-pads for airport transfers, these five chalets represent the absolute zenith of the alpine lifestyle.</p>`,
    category: "Luxury Stays",
    date: "October 30, 2024",
    author: "James Chen",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000"
  }
];

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const post = BLOG_POSTS.find(p => p.id === resolvedParams.id);

  if (!post) {
    return (
      <main className="pt-40 pb-20 min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-950 dark:text-white mb-6">Article Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          The article you are looking for does not exist or has been removed.
        </p>
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3 rounded-full font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 min-h-screen bg-white dark:bg-black">
      {/* Hero Image */}
      <div className="w-full h-[40vh] md:h-[60vh] relative mb-12 md:mb-16">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-950/40" />
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-primary-900 -mt-32 md:-mt-40 relative z-10 p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-primary-800">
          
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-gold-600 dark:text-gold-400 font-semibold text-sm hover:text-gold-500 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">
            <span className="bg-gold-50 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400 px-3 py-1 rounded-full uppercase tracking-wider text-xs">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-950 dark:text-white mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-between border-y border-gray-100 dark:border-primary-800 py-6 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 dark:bg-primary-800 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
                 <User className="w-6 h-6 text-gray-500" />
              </div>
              <div>
                <p className="font-semibold text-primary-950 dark:text-white">{post.author}</p>
                <p className="text-sm text-gray-500">Editor</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-500 hidden md:block">Share:</span>
              <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-primary-950 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-900/30 transition-colors">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-primary-950 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-900/30 transition-colors">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-primary-950 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-900/30 transition-colors">
                <Linkedin className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div 
            className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-bold prose-headings:text-primary-950 dark:prose-headings:text-white prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed prose-a:text-gold-600 hover:prose-a:text-gold-500"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
        </div>
      </div>
    </main>
  );
}
