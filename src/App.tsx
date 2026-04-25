/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingCart, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  Plus, 
  Minus, 
  Star, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Smartphone, 
  CheckCircle2, 
  ArrowUp,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  Calendar,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- DATA ---

const LOCATIONS = [
  { id: 1, name: "Popeyes - Times Square", address: "1500 Broadway, New York, NY 10036", phone: "(212) 221-3800", lat: 40.7580, lng: -73.9855, hours: "Mon–Sun: 7:00 AM – 12:00 AM", dineIn: true, driveThru: false, delivery: true },
  { id: 2, name: "Popeyes - Downtown Brooklyn", address: "490 Fulton St, Brooklyn, NY 11201", phone: "(718) 624-9100", lat: 40.6915, lng: -73.9851, hours: "Mon–Sun: 8:00 AM – 11:00 PM", dineIn: true, driveThru: false, delivery: true },
  { id: 3, name: "Popeyes - Chicago Loop", address: "175 W Jackson Blvd, Chicago, IL 60604", phone: "(312) 427-2222", lat: 41.8779, lng: -87.6337, hours: "Mon–Fri: 7:00 AM – 10:00 PM, Sat–Sun: 8:00 AM – 10:00 PM", dineIn: true, driveThru: false, delivery: true },
  { id: 4, name: "Popeyes - Atlanta Midtown", address: "860 Peachtree St NE, Atlanta, GA 30308", phone: "(404) 888-1900", lat: 33.7793, lng: -84.3831, hours: "Mon–Sun: 10:00 AM – 11:00 PM", dineIn: true, driveThru: true, delivery: true },
  { id: 5, name: "Popeyes - Houston Galleria", address: "5015 Westheimer Rd, Houston, TX 77056", phone: "(713) 621-6100", lat: 29.7391, lng: -95.4677, hours: "Mon–Sun: 10:00 AM – 12:00 AM", dineIn: true, driveThru: true, delivery: true },
  { id: 6, name: "Popeyes - Los Angeles Hollywood", address: "6801 Hollywood Blvd, Los Angeles, CA 90028", phone: "(323) 463-7000", lat: 34.1022, lng: -118.3401, hours: "Mon–Sun: 9:00 AM – 1:00 AM", dineIn: true, driveThru: false, delivery: true },
  { id: 7, name: "Popeyes - Miami South Beach", address: "1234 Washington Ave, Miami Beach, FL 33139", phone: "(305) 672-5100", lat: 25.7825, lng: -80.1320, hours: "Mon–Sun: 10:00 AM – 2:00 AM", dineIn: true, driveThru: false, delivery: true },
  { id: 8, name: "Popeyes - Dallas Uptown", address: "3100 McKinney Ave, Dallas, TX 75204", phone: "(214) 521-3800", lat: 32.8021, lng: -96.8014, hours: "Mon–Sun: 10:00 AM – 11:00 PM", dineIn: true, driveThru: true, delivery: true },
  { id: 9, name: "Popeyes - New Orleans French Quarter", address: "251 N Peters St, New Orleans, LA 70130", phone: "(504) 522-1931", lat: 29.9584, lng: -90.0644, hours: "Mon–Sun: 9:00 AM – 12:00 AM", dineIn: true, driveThru: false, delivery: true },
  { id: 10, name: "Popeyes - Washington DC Penn Quarter", address: "700 7th St NW, Washington, DC 20001", phone: "(202) 393-1900", lat: 38.8951, lng: -77.0219, hours: "Mon–Sun: 10:00 AM – 11:00 PM", dineIn: true, driveThru: false, delivery: true }
];

const MENU_ITEMS = [
  { id: 'c1', name: "Classic Leg & Thigh", category: "Chicken", price: 4.99, description: "Juicy, hand-battered chicken, fried to perfection.", icon: "🍗" },
  { id: 'c2', name: "Spicy Chicken Breast", category: "Chicken", price: 5.49, description: "Kick it up a notch with our famous spicy marinade.", icon: "🍗" },
  { id: 'c3', name: "Blackened Chicken", category: "Chicken", price: 5.99, description: "Seasoned with bold Cajun spices, zero breading.", icon: "🍗" },
  { id: 'c4', name: "Tenders (3pc)", category: "Chicken", price: 6.99, description: "Hand-crafted tenders with your choice of dipping sauce.", icon: "🍗" },
  { id: 's1', name: "Classic Chicken Sandwich", category: "Sandwiches", price: 4.99, description: "The sandwich that broke the internet. Crispy, juicy, iconic.", icon: "🍔" },
  { id: 's2', name: "Spicy Chicken Sandwich", category: "Sandwiches", price: 5.49, description: "A spicy flare on our legendary chicken sandwich.", icon: "🍔" },
  { id: 's3', name: "Deluxe Sandwich", category: "Sandwiches", price: 6.49, description: "With lettuce, tomato, and extra pickles.", icon: "🍔" },
  { id: 's4', name: "Ghost Pepper Sandwich", category: "Sandwiches", price: 6.99, description: "Blazing hot flavor for the boldest Bayou fans.", icon: "🔥" },
  { id: 'sd1', name: "Cajun Fries", category: "Sides", price: 2.99, description: "Crispy fries dusted with our signature Cajun seasoning.", icon: "🍟" },
  { id: 'sd2', name: "Red Beans & Rice", category: "Sides", price: 2.49, description: "Hearty, slow-cooked red beans served over seasoned rice.", icon: "🍚" },
  { id: 'sd3', name: "Coleslaw", category: "Sides", price: 1.99, description: "Cool, crisp, and slightly sweet. The perfect balance.", icon: "🥗" },
  { id: 'sd4', name: "Mashed Potatoes", category: "Sides", price: 2.49, description: "Creamy mashed potatoes with our signature Cajun gravy.", icon: "🥣" },
  { id: 'd1', name: "Lemonade", category: "Drinks", price: 2.49, description: "Refreshing classic lemonade.", icon: "🥤" },
  { id: 'd2', name: "Sweet Tea", category: "Drinks", price: 1.99, description: "Freshly brewed Southern-style sweet tea.", icon: "🥤" },
  { id: 'd3', name: "Frozen Lemonade", category: "Drinks", price: 3.49, description: "Icy, slushy, and full of citrus flavor.", icon: "❄️" },
  { id: 'p1', name: "Cinnamon Apple Pie", category: "Desserts", price: 1.99, description: "Warm, flaky pastry with a spiced apple filling.", icon: "🥧" }
];

const DEALS = [
  { id: 'deal1', name: "2-Can Dine for $12.99", description: "2 sandwiches + 2 sides + 2 drinks", expires: 48, price: 12.99 },
  { id: 'deal2', name: "Free Spicy Sandwich", description: "Free with any $15 order", expires: 24, price: 0 },
  { id: 'deal3', name: "Family Feast $29.99", description: "8pc chicken + 4 large sides + 4 biscuits", expires: 72, price: 29.99 }
];

const TESTIMONIALS = [
  { id: 1, text: "Best chicken sandwich I've ever had. The spicy one changed my life.", name: "Marcus T.", city: "Atlanta, GA" },
  { id: 2, text: "Popeyes in New Orleans felt like home cooking. Incredible.", name: "Diane R.", city: "New Orleans, LA" },
  { id: 3, text: "The tenders and Cajun fries combo is undefeated. Period.", name: "Jordan K.", city: "Houston, TX" },
  { id: 4, text: "I drove 20 minutes just for Popeyes. Worth every mile.", name: "Samantha B.", city: "Chicago, IL" },
  { id: 5, text: "Ghost pepper sandwich is not for the weak. I loved every bite.", name: "Carlos M.", city: "Miami, FL" }
];

// --- COMPONENTS ---

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={`py-20 px-6 ${className}`}
  >
    {children}
  </motion.section>
);

export default function App() {
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState("All");
  const [locationSearch, setLocationSearch] = useState("");
  const [filteredLocations, setFilteredLocations] = useState(LOCATIONS);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [countdown, setCountdown] = useState({ h: 0, m: 0, s: 0 });
  const [cateringSubmitted, setCateringSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // --- LOGIC ---

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59);
      const diff = endOfDay.getTime() - now.getTime();
      setCountdown({
        h: Math.floor(diff / (1000 * 60 * 60)),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    if (cart.length === 0) setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return newQty === 0 ? null : { ...item, qty: newQty };
      }
      return item;
    }).filter(Boolean) as any[]);
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartTax = cartSubtotal * 0.085;
  const cartTotal = cartSubtotal + cartTax;

  const filteredMenuItems = useMemo(() => {
    if (activeMenuTab === "All") return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeMenuTab);
  }, [activeMenuTab]);

  const handleLocationSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = locationSearch.toLowerCase();
    const results = LOCATIONS.filter(loc => 
      loc.name.toLowerCase().includes(query) || 
      loc.address.toLowerCase().includes(query)
    );
    setFilteredLocations(results);
  };

  const isOpenNow = (hoursStr: string) => {
    // Simple check: assume open if mon-sun
    return true; // Simplified for this demo
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* 1. NAVIGATION */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white text-brand-black shadow-xl h-20" : "bg-transparent text-white h-24"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-popeyes-orange rounded-full flex items-center justify-center text-white font-display text-2xl">
              P
            </div>
            <span className="font-display text-3xl tracking-tighter">POPEYES</span>
          </div>

          <ul className="hidden md:flex items-center gap-8 font-bold uppercase tracking-widest text-sm">
            {['Menu', 'Locations', 'Deals', 'Catering', 'Our Story'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-popeyes-orange transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:text-popeyes-orange transition-colors"
              aria-label="View Cart"
            >
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {cart.reduce((a, b) => a + b.qty, 0)}
                </span>
              )}
            </button>
            <button className="hidden md:block btn-primary">Order Now</button>
            <button 
              className="md:hidden p-2" 
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col p-10"
          >
            <button 
              className="absolute top-6 right-6 p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <ul className="flex flex-col gap-8 text-4xl font-display uppercase mt-10">
              {['Menu', 'Locations', 'Deals', 'Catering', 'Our Story'].map(link => (
                <li key={link} onClick={() => setIsMobileMenuOpen(false)}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`}>{link}</a>
                </li>
              ))}
            </ul>
            <button className="btn-primary mt-auto text-xl py-5">Order Now</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden bg-brand-black">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-popeyes-orange skew-x-[-15deg] translate-x-1/2 opacity-20 -z-10" />
        
        {/* Spice Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i} 
              className="spice-particle" 
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-6xl md:text-8xl leading-[0.9] mb-6">
              Louisiana <span className="text-popeyes-orange">Fast.</span><br />
              Louisiana <span className="text-popeyes-orange">Good.</span>
            </h1>
            <p className="text-xl opacity-80 mb-10 max-w-lg leading-relaxed">
              Bold flavors. Real recipes. Straight from the bayou since 1972. Our chicken is marinated for 12 hours in authentic Louisiana spices.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary px-10 py-5 text-lg">Order Now</button>
              <button className="btn-outline px-10 py-5 text-lg">Explore Menu</button>
            </div>

            <div className="mt-12 flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 w-fit">
              <div className="w-12 h-12 bg-brand-gold/20 rounded-lg flex items-center justify-center text-brand-gold">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs uppercase font-bold text-brand-gold tracking-widest">Today's Deal Ends In:</p>
                <p className="font-display text-2xl">
                  {countdown.h.toString().padStart(2, '0')}:
                  {countdown.m.toString().padStart(2, '0')}:
                  {countdown.s.toString().padStart(2, '0')}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            {/* CSS ART CHICKEN SANDWICH */}
            <motion.div 
              initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[400px] h-[400px]"
            >
              {/* Bun Top */}
              <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[80%] h-[20%] bg-[#E8A858] rounded-t-[100px] shadow-inner z-30" />
              {/* Pickles */}
              <div className="absolute top-[38%] left-1/2 -translate-x-1/2 w-[60%] flex justify-around z-20">
                <div className="w-8 h-3 bg-[#4A5D23] rounded-full" />
                <div className="w-8 h-3 bg-[#4A5D23] rounded-full" />
                <div className="w-8 h-3 bg-[#4A5D23] rounded-full" />
              </div>
              {/* Chicken */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[90%] h-[25%] bg-[#964B00] rounded-2xl border-4 border-[#783C00] shadow-xl z-20" />
              {/* Mayo */}
              <div className="absolute top-[38%] left-1/2 -translate-x-1/2 w-[70%] h-[5%] bg-white/40 blur-sm rounded-full z-25" />
              {/* Bun Bottom */}
              <div className="absolute top-[62%] left-1/2 -translate-x-1/2 w-[80%] h-[12%] bg-[#E8A858] rounded-b-[40px] shadow-lg z-10" />
              
              {/* Steam lines */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-4 opacity-50">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ y: [0, -20, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    className="w-1 h-12 bg-white/20 rounded-full blur-sm"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. TRUST BAR */}
      <div className="bg-popeyes-orange py-4 w-full shadow-2xl relative z-40 transform -rotate-1 md:-rotate-2 scale-105">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-20">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-20 items-center">
                <span className="font-display text-sm md:text-xl text-white flex items-center gap-2">
                  <CheckCircle2 size={18} /> 3,700+ LOCATIONS WORLDWIDE
                </span>
                <span className="font-display text-sm md:text-xl text-white flex items-center gap-2">
                  <CheckCircle2 size={18} /> 50+ YEARS OF BOLD FLAVOR
                </span>
                <span className="font-display text-sm md:text-xl text-white flex items-center gap-2">
                  <CheckCircle2 size={18} /> 4.7★ CUSTOMER RATING
                </span>
                <span className="font-display text-sm md:text-xl text-white flex items-center gap-2">
                  <CheckCircle2 size={18} /> BEST CHICKEN SANDWICH 2024
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. MENU SECTION */}
      <Section id="menu" className="bg-[#1f1f1f]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4 relative inline-block">
              The Menu
              <div className="absolute -bottom-2 left-0 w-1/2 h-2 bg-popeyes-orange" />
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              {["All", "Chicken", "Sandwiches", "Sides", "Drinks", "Desserts"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveMenuTab(tab)}
                  className={`px-6 py-2 rounded-full font-bold transition-all ${
                    activeMenuTab === tab 
                      ? "bg-popeyes-orange text-white" 
                      : "bg-white/5 text-white/60 hover:bg-white/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="glass-card flex flex-col group h-full"
                >
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl leading-tight">{item.name}</h3>
                    <span className="bg-popeyes-orange/20 text-popeyes-orange text-xs font-bold px-2 py-1 rounded">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 mb-4 line-clamp-2">{item.description}</p>
                  <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[10px] uppercase tracking-tighter opacity-40">{item.category}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="p-2 bg-white/10 rounded-full hover:bg-popeyes-orange transition-colors group"
                      aria-label="Add to cart"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </Section>

      {/* 5. CART SIDEBAR */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70]"
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-black z-[80] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-2xl">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:text-popeyes-orange">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                    <ShoppingCart size={64} className="mb-4" />
                    <p className="text-xl">Your tray is empty.</p>
                    <button onClick={() => setIsCartOpen(false)} className="text-popeyes-orange mt-2 uppercase font-bold text-sm underline">Start Ordering</button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center text-3xl">{item.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <p className="text-xs text-white/40">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-white/5 rounded-lg px-2">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:text-popeyes-orange"><Minus size={14} /></button>
                        <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:text-popeyes-orange"><Plus size={14} /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-white/5 border-t border-white/10 space-y-4">
                  <div className="space-y-1 text-sm opacity-60">
                    <div className="flex justify-between"><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Tax (8.5%)</span><span>${cartTax.toFixed(2)}</span></div>
                  </div>
                  <div className="flex justify-between text-2xl font-display">
                    <span>Total</span>
                    <span className="text-brand-gold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => { setOrderPlaced(true); setCart([]); }}
                    className="btn-primary w-full py-4 text-lg"
                  >
                    Proceed to Checkout
                  </button>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-full text-center text-xs uppercase tracking-widest font-bold opacity-40 hover:opacity-100"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 6. DEALS SECTION */}
      <Section id="deals" className="bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl text-center mb-12">Hot Deals. <span className="text-popeyes-orange">Limited Time.</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {DEALS.map((deal) => (
              <div key={deal.id} className="relative glass-card overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-2 bg-popeyes-orange" />
                <div className="mb-4">
                  <span className="text-[10px] bg-brand-gold text-brand-black font-bold px-2 py-1 rounded">HOT OFFER</span>
                </div>
                <h3 className="text-2xl mb-2">{deal.name}</h3>
                <p className="text-sm opacity-60 mb-6">{deal.description}</p>
                <div className="flex items-center gap-2 mb-6 text-popeyes-orange">
                  <Clock size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Expires in {deal.expires} Hours</span>
                </div>
                <button 
                  onClick={() => addToCart({ ...deal, price: deal.price, icon: "🔥" })}
                  className="btn-primary w-full"
                >
                  Claim Deal
                </button>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. WHY POPEYES */}
      <Section className="bg-[#151515] text-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { title: "Real Louisiana Recipes", desc: "No imitation here. Authentic spices direct from New Orleans since day one.", icon: <Star className="mx-auto text-brand-gold mb-4" size={40} /> },
            { title: "Never Frozen Chicken", desc: "Always fresh, never frozen. Quality starts from the source.", icon: <CheckCircle2 className="mx-auto text-popeyes-orange mb-4" size={40} /> },
            { title: "Marinated 12 Hours", desc: "Slow-marinated in our signature spice blend for maximum flavor.", icon: <Clock className="mx-auto text-white/20 mb-4" size={40} /> },
            { title: "Family-Style Portions", desc: "Feeding the crew is easy with our big bayou-sized buckets.", icon: <Users className="mx-auto text-popeyes-orange mb-4" size={40} /> }
          ].map((item, idx) => (
            <div key={idx} className="group">
              {item.icon}
              <h3 className="text-xl mb-3 group-hover:text-popeyes-orange transition-colors">{item.title}</h3>
              <p className="text-xs opacity-50 px-4 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. LOCATION FINDER */}
      <Section id="locations" className="bg-brand-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl mb-6">Find Your Nearest Popeyes</h2>
            <form onSubmit={handleLocationSearch} className="flex max-w-xl mx-auto gap-4">
              <input 
                type="text" 
                placeholder="Enter city, state or zip code" 
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 outline-none focus:border-popeyes-orange"
                value={locationSearch}
                onChange={(e) => setLocationSearch(e.target.value)}
              />
              <button type="submit" className="btn-primary">Search</button>
            </form>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredLocations.length > 0 ? (
              filteredLocations.map(loc => (
                <div key={loc.id} className="glass-card flex flex-col md:flex-row gap-6 hover:border-popeyes-orange/30 transition-colors">
                  <div className="md:w-1/3 aspect-video md:aspect-square bg-white/5 rounded-xl flex items-center justify-center overflow-hidden relative">
                    <MapPin size={48} className="text-popeyes-orange/20" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-green-500 rounded text-[10px] font-bold">OPEN NOW</div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-1">{loc.name}</h3>
                    <p className="text-xs opacity-40 mb-3">{loc.address}</p>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="text-[10px] font-bold flex items-center gap-1 opacity-60">
                        <Clock size={12} /> {loc.hours}
                      </div>
                      <div className="flex gap-2">
                        {loc.dineIn && <span className="bg-white/5 px-2 py-0.5 rounded text-[8px] font-bold">DINE-IN</span>}
                        {loc.driveThru && <span className="bg-white/5 px-2 py-0.5 rounded text-[8px] font-bold">DRIVE-THRU</span>}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <a 
                        href={`https://maps.google.com/?q=${loc.lat},${loc.lng}`}
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-outline py-2 px-4 text-xs flex-1"
                      >
                        Directions
                      </a>
                      <button 
                        onClick={() => setIsCartOpen(true)}
                        className="btn-primary py-2 px-4 text-xs flex-1"
                      >
                        Order Pickup
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center opacity-40">
                <p className="text-2xl">No locations found. Try another city.</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 9. CATERING SECTION */}
      <Section id="catering" className="bg-[#1f1f1f]">
        <div className="max-w-7xl mx-auto lg:flex gap-20 items-center">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-6xl mb-6">Feed the Whole Crew</h2>
            <p className="text-xl opacity-60 mb-8">Popeyes catering serves groups of 10 to 500+. Perfect for game days, office events, and celebrations.</p>
            <ul className="space-y-4 mb-10">
              {["Minimum 10 people", "48-hour advance notice", "Delivery available", "Custom menu options"].map(item => (
                <li key={item} className="flex items-center gap-3 font-bold">
                  <div className="w-6 h-6 bg-popeyes-orange rounded-full flex items-center justify-center text-white"><CheckCircle2 size={16} /></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2">
            <div className="glass-card bg-brand-black/40 border-popeyes-orange/20">
              {cateringSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-2xl mb-2">Thanks for Reaching Out!</h3>
                  <p className="opacity-60">A catering specialist will contact you within 24 hours.</p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); setCateringSubmitted(true); }}
                  className="space-y-4"
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-2">Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-popeyes-orange transition-colors" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-2">Email</label>
                      <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-popeyes-orange transition-colors" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-2 flex items-center gap-1"><Calendar size={10} /> Event Date</label>
                      <input required type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-popeyes-orange transition-colors" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-2 flex items-center gap-1"><Users size={10} /> Guest Count</label>
                      <input required type="number" min="10" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-popeyes-orange transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-2">Message</label>
                    <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-popeyes-orange h-24 mb-4" placeholder="Tell us about your event..."></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 text-lg">Send Inquiry</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* 10. TESTIMONIALS CAROUSEL */}
      <Section className="bg-brand-black overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="py-10"
            >
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="text-brand-gold fill-brand-gold" size={24} />)}
              </div>
              <blockquote className="text-3xl md:text-5xl font-display italic leading-tight mb-8">
                "{TESTIMONIALS[activeTestimonial].text}"
              </blockquote>
              <cite className="not-italic text-lg">
                <span className="text-popeyes-orange font-bold">— {TESTIMONIALS[activeTestimonial].name}</span>, {TESTIMONIALS[activeTestimonial].city}
              </cite>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-6">
            <button 
              onClick={() => setActiveTestimonial(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length)}
              className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all ${i === activeTestimonial ? "bg-popeyes-orange w-8" : "bg-white/20"}`}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* 11. APP DOWNLOAD */}
      <section className="bg-popeyes-orange py-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto md:flex items-center gap-20">
          <div className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left">
            <h2 className="text-6xl mb-6 leading-none">Order Smarter with the <span className="text-brand-black">Popeyes App</span></h2>
            <p className="text-xl mb-10 text-white/90">Earn points, unlock rewards, and skip the line. Your first mobile order gets a free chicken sandwich.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button className="bg-brand-black text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold hover:scale-105 transition-transform">
                <Smartphone size={24} /> App Store
              </button>
              <button className="bg-brand-black text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold hover:scale-105 transition-transform">
                <Smartphone size={24} /> Google Play
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* CSS PHONE MOCKUP */}
            <div className="w-[280px] h-[550px] bg-brand-black rounded-[40px] border-[8px] border-black/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[#111] p-4 flex flex-col">
                <div className="h-6 w-1/2 bg-white/10 rounded-full mx-auto mt-2" />
                <div className="mt-8 space-y-4">
                  <div className="h-32 bg-popeyes-orange rounded-2xl flex items-center justify-center font-display text-2xl">REWARDS</div>
                  <div className="h-20 bg-white/5 rounded-xl border border-white/10 flex items-center p-3 gap-3">
                    <div className="w-12 h-12 bg-popeyes-orange rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <div className="h-2 w-3/4 bg-white/20 rounded" />
                      <div className="h-2 w-1/2 bg-white/10 rounded" />
                    </div>
                  </div>
                  <div className="h-20 bg-white/5 rounded-xl border border-white/10 flex items-center p-3 gap-3">
                    <div className="w-12 h-12 bg-brand-gold rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <div className="h-2 w-3/4 bg-white/20 rounded" />
                      <div className="h-2 w-1/2 bg-white/10 rounded" />
                    </div>
                  </div>
                </div>
                <div className="mt-auto h-12 bg-popeyes-orange rounded-xl flex items-center justify-center font-bold text-xs uppercase tracking-widest">Order Now</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER SIGNUP */}
      <section className="bg-[#0a0a0a] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl mb-1">Get the Hottest Deals First</h3>
            <p className="opacity-40 text-sm">Join 2M+ fans getting spice in their inbox.</p>
          </div>
          <div className="w-full max-w-md">
            {newsletterSubmitted ? (
              <p className="text-green-500 font-bold flex items-center gap-2">
                <CheckCircle2 size={24} /> You're in! Check your inbox for a welcome offer.
              </p>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); setNewsletterSubmitted(true); }}
                className="flex gap-3"
              >
                <input 
                  required 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 outline-none focus:border-popeyes-orange"
                />
                <button type="submit" className="btn-primary">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-brand-black pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-popeyes-orange rounded-full flex items-center justify-center font-display text-xl">P</div>
              <span className="font-display text-2xl">POPEYES</span>
            </div>
            <p className="text-sm opacity-40 leading-relaxed max-w-xs">
              Bringing the flavors of Louisiana to the world since 1972. Bold, spicy, and always authentic.
            </p>
          </div>
          <div>
            <h4 className="text-brand-gold mb-6 tracking-widest text-xs font-bold uppercase">Explore</h4>
            <ul className="space-y-4 text-sm opacity-60">
              <li><a href="#menu" className="hover:text-popeyes-orange transition-colors">Menu</a></li>
              <li><a href="#deals" className="hover:text-popeyes-orange transition-colors">Deals</a></li>
              <li><a href="#catering" className="hover:text-popeyes-orange transition-colors">Catering</a></li>
              <li><a href="#locations" className="hover:text-popeyes-orange transition-colors">Locations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-brand-gold mb-6 tracking-widest text-xs font-bold uppercase">Support</h4>
            <ul className="space-y-4 text-sm opacity-60">
              <li><a href="#" className="hover:text-popeyes-orange transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-popeyes-orange transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-popeyes-orange transition-colors">Accessibility</a></li>
              <li><a href="#" className="hover:text-popeyes-orange transition-colors">Gift Cards</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-brand-gold mb-6 tracking-widest text-xs font-bold uppercase">Follow Us</h4>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-popeyes-orange transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-bold tracking-widest opacity-30">
          <p>© 2025 Popeyes Louisiana Kitchen. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </footer>

      {/* FLOATING ELEMENTS */}
      {/* Mobile Sticky Order Button */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-brand-black/80 backdrop-blur-md border-t border-white/10 z-[55]">
        <button className="btn-primary w-full py-4 text-xl">Order Pickup</button>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 md:bottom-8 md:right-8 bg-popeyes-orange w-12 h-12 rounded-full flex items-center justify-center shadow-2xl z-50 hover:bg-popeyes-dark hover:scale-110 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Order Confirmation Modal */}
      <AnimatePresence>
        {orderPlaced && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={() => setOrderPlaced(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative bg-brand-black border border-popeyes-orange/30 p-10 rounded-3xl max-w-sm text-center shadow-2xl"
            >
              <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse text-6xl">
                🎉
              </div>
              <h2 className="text-4xl mb-4">Order Placed!</h2>
              <p className="opacity-60 mb-8 leading-relaxed">Your feast is being prepared by our bayou chefs. Ready for pickup in <span className="text-white font-bold">15–20 minutes</span>.</p>
              <button 
                onClick={() => setOrderPlaced(false)}
                className="btn-primary w-full"
              >
                Sweet!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MARQUEE ANIMATION CSS */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
