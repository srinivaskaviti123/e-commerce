"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  ShoppingBag, 
  Search, 
  User, 
  ArrowRight,
  Sparkles,
  Layers,
  Flame,
  Wind,
  Sun,
  X,
  CheckCircle2,
  Menu
} from "lucide-react";
import { useState } from "react";

export default function CollectionsPage() {
  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const collections = [
    {
      title: "The Summer Edit",
      subtitle: "2026 COLLECTION",
      description: "Lightweight, airy, and full of sunshine. Handcrafted pieces for the modern home.",
      image: "/prod_bureau.png",
      count: "24 Items",
      color: "#F59E0B",
      icon: <Sun className="w-5 h-5" />,
      tag: "TRENDING"
    },
    {
      title: "Artisanal Tableware",
      subtitle: "MASTERPIECE SERIES",
      description: "Elevation for your daily rituals. Stoneware and copper pieces from our best artisans.",
      image: "/stoneware_spoon.png",
      count: "36 Items",
      color: "#EC4899",
      icon: <Flame className="w-5 h-5" />,
      tag: "NEW"
    },
    {
      title: "Minimalist Living",
      subtitle: "CORE COLLECTION",
      description: "Quiet luxury for every corner. Furniture designed for clarity and peace.",
      image: "/prod_armoire.png",
      count: "18 Items",
      color: "#7C3AED",
      icon: <Wind className="w-5 h-5" />,
      tag: "ESSENTIAL"
    },
    {
      title: "Heritage Roots",
      subtitle: "CULTURAL SERIES",
      description: "Inspired by timeless traditions. Reimagining heritage for the modern world.",
      image: "/copper_pot.png",
      count: "42 Items",
      color: "#06B6D4",
      icon: <Layers className="w-5 h-5" />,
      tag: "LIMITED"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col" style={{ background: "#FFFBF0", fontFamily: "'Outfit', sans-serif" }}>
      {/* Header */}
      <header className="w-full px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="flex-1 flex items-center gap-4">
          <button className="md:hidden p-2 -ml-2 text-slate-900 hover:bg-slate-50 rounded-full transition-colors" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/" className="text-2xl md:text-3xl font-black tracking-tight"
            style={{ background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 50%, #F59E0B 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            3.O HOME
          </Link>
        </div>
        <nav className="hidden md:flex flex-1 justify-center items-center gap-10">
          <Link href="/shop" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">SHOP</Link>
          <Link href="/collections" className="text-xs font-black text-slate-900 border-b-2 border-violet-600 pb-1 uppercase tracking-widest">COLLECTIONS</Link>
          <Link href="/about" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">ABOUT</Link>
        </nav>
        <div className="flex-1 flex justify-end items-center gap-2 md:gap-3">
          <button className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center hover:bg-violet-100 transition-colors">
            <Search className="w-4 h-4 text-slate-600" />
          </button>
          <button className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center hover:bg-violet-100 transition-colors">
            <User className="w-4 h-4 text-slate-600" />
          </button>
          <button className="flex items-center gap-2 text-xs md:text-sm font-bold text-white px-4 md:px-5 py-2 rounded-full transition-all duration-300 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 15px rgba(124,58,237,0.35)" }}>
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">BAG (0)</span>
            <span className="sm:hidden">0</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 md:py-16">
        {/* Page Title */}
        <div className="text-center mb-12 md:mb-20 animate-slide-up">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-600 text-[10px] font-black uppercase tracking-widest mb-6">
              <Sparkles className="w-3 h-3" /> Curated Editions
           </div>
           <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-slate-900 mb-6 md:mb-8 tracking-tighter" style={{ fontFamily: "'Playfair Display', serif" }}>
              Explore <span style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Themes</span>
           </h1>
           <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              Our collections are more than just products; they are curated stories meant to inspire and elevate your living experience.
           </p>
        </div>

        {/* Collections Grid */}
        <div className="space-y-10 md:space-y-16">
          {collections.map((collection, idx) => (
             <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center group`}>
                {/* Image Section */}
                <div className="flex-1 w-full relative aspect-video md:aspect-[4/3] rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl">
                   <div className="absolute inset-0 bg-slate-900 group-hover:bg-opacity-20 transition-all duration-700 z-10 opacity-10"></div>
                   <Image src={collection.image} alt={collection.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                   
                   {/* Overlay Badge */}
                   <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20 px-4 md:px-6 py-2 rounded-2xl bg-white/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-black tracking-widest transition-all group-hover:bg-white group-hover:text-slate-900">
                      {collection.tag}
                   </div>
                   
                   {/* Circle Decoration */}
                   <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full border-[1.5rem] border-white/10 z-20 transition-all duration-1000 group-hover:scale-150"></div>
                </div>

                {/* Content Section */}
                <div className="flex-1 space-y-5 md:space-y-8 p-2 md:p-4">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-white shadow-xl"
                        style={{ background: collection.color }}>
                         {collection.icon}
                      </div>
                      <div>
                         <p className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: collection.color }}>{collection.subtitle}</p>
                         <p className="text-xs font-bold text-slate-400">{collection.count}</p>
                      </div>
                   </div>

                   <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                      {collection.title}
                   </h2>

                   <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-md">
                      {collection.description}
                   </p>

                   <div className="pt-2 md:pt-4">
                      <button className="group/btn flex items-center gap-3 md:gap-4 px-7 md:px-10 py-4 md:py-5 rounded-full text-sm font-black text-white transition-all hover:gap-6 hover:scale-105 shadow-xl"
                        style={{ background: `linear-gradient(135deg, ${collection.color}, ${collection.color}cc)` }}>
                         View Collection 
                         <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                   </div>
                </div>
             </div>
          ))}
        </div>

        {/* Feature Banner */}
        <section className="mt-16 md:mt-32 rounded-3xl md:rounded-[3.5rem] p-8 sm:p-12 md:p-24 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1A0533, #312E81)" }}>
           {/* Abstract shapes */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-[100px]"></div>
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px]"></div>
           
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-white mb-6 md:mb-8 tracking-tighter">
                Stay Ahead of the <span style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Curve</span>
              </h2>
              <p className="text-white/60 text-base md:text-lg mb-8 md:mb-12">
                Subscribe to receive notifications about our exclusive seasonal drops and limited edition collaborations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                 <input type="email" placeholder="Your favorite email" className="flex-1 px-6 md:px-8 py-4 md:py-5 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-violet-400 transition-colors" />
                 <button 
                    onClick={() => setShowModal(true)}
                    className="px-8 md:px-10 py-4 md:py-5 rounded-2xl bg-white text-slate-900 font-black text-sm uppercase tracking-widest hover:bg-violet-400 hover:text-white transition-all">
                    ADD ME
                  </button>
              </div>
           </div>
        </section>
      </main>

      {/* Colorful Footer */}
      <footer className="w-full relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)" }}>
        {/* Decorative Blur Orbs */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-600/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
              <div className="max-w-xs">
                 <h3 className="text-4xl font-black mb-6" style={{ background: "linear-gradient(135deg, #A78BFA, #F472B6, #FB923C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>3.O HOME</h3>
                 <p className="text-indigo-100/60 text-sm leading-relaxed">Professional grade cosmetics for everyone. Helping you feel comfortable in your own skin since day one.</p>
              </div>
              <div className="flex gap-16 flex-wrap">
                 <div>
                    <h5 className="text-[10px] font-black text-violet-400 uppercase tracking-widest mb-6">Collections</h5>
                    <ul className="space-y-4 text-xs font-bold text-indigo-100/60">
                       <li className="hover:text-white cursor-pointer transition-colors">Spring 2026</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Artisan Series</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Kitchen Glass</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Bedroom Soul</li>
                    </ul>
                 </div>
                 <div>
                    <h5 className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-6">Support</h5>
                    <ul className="space-y-4 text-xs font-bold text-indigo-100/60">
                       <li className="hover:text-white cursor-pointer transition-colors">Our Ethos</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Journal</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Collaborations</li>
                       <li className="hover:text-white cursor-pointer transition-colors">Press</li>
                    </ul>
                 </div>
              </div>
           </div>
           
           <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black tracking-[0.3em] uppercase">
              <p className="text-white/30">© 2026 <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #A78BFA, #F472B6, #FB923C, #A78BFA)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>3.O HOME</span>. ALL RIGHTS RESERVED</p>
              <div className="flex gap-8">
                 <span className="text-white/30">CRAFTED BY <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #FB923C, #F472B6, #A78BFA, #FB923C)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>ZUBER</span> WITH LOVE</span>
              </div>
           </div>
        </div>
      </footer>
      {/* Response Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-lg bg-white rounded-[3rem] p-12 text-center shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-300">
            {/* Decorative Orbs inside Modal */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-50 transition-colors"
            >
              <X className="w-6 h-6 text-slate-400" />
            </button>
            
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                <CheckCircle2 className="w-10 h-10 text-indigo-600" />
              </div>
            </div>
            
            <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Collection Alert!</h3>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              You're now on the VIP list for <span className="font-black text-slate-900">3.O HOME</span> collections. 
              We'll notify you <span className="italic">12 hours before</span> the public drops.
            </p>
            
            <button 
              onClick={() => setShowModal(false)}
              className="w-full py-6 rounded-2xl bg-indigo-600 text-white font-black text-sm uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Back to Catalog
            </button>
            
            <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              Design for the bold.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col bg-white animate-in slide-in-from-left duration-300">
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <Link href="/" className="text-2xl font-black tracking-tight"
              style={{ background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 50%, #F59E0B 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              onClick={() => setMobileMenuOpen(false)}>
              3.O HOME
            </Link>
            <button className="p-2 -mr-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex flex-col p-6 gap-6 text-lg font-black uppercase tracking-widest">
            <Link href="/shop" className="text-slate-400 hover:text-slate-900 border-b border-slate-100 pb-4 transition-colors" onClick={() => setMobileMenuOpen(false)}>SHOP</Link>
            <Link href="/collections" className="text-violet-600 border-b border-slate-100 pb-4" onClick={() => setMobileMenuOpen(false)}>COLLECTIONS</Link>
            <Link href="/about" className="text-slate-400 hover:text-slate-900 border-b border-slate-100 pb-4 transition-colors" onClick={() => setMobileMenuOpen(false)}>ABOUT</Link>
          </div>
          <div className="mt-auto p-6 border-t border-slate-100 flex justify-between items-center bg-slate-50">
            <button className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900">
              <User className="w-5 h-5" /> Account
            </button>
            <button className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900">
              <Search className="w-5 h-5" /> Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}