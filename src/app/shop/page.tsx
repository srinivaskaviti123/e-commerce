"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Search,
  User,
  Heart,
  Filter,
  ChevronDown,
  Star,
  Sparkles,
  X,
  CheckCircle2,
  Menu
} from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  title: string;
  price: string;
  originalPrice?: string;
  subtitle: string;
  image: string;
  badge?: string;
  rating: number;
}

export default function ShopPage() {
  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const products: Product[] = [
    { id: 1, title: "IRREGULAR Stoneware Spoon", price: "₹550", originalPrice: "₹1,200", subtitle: "TABLEWARE", image: "/stoneware_spoon.png", badge: "HOT", rating: 4.8 },
    { id: 2, title: "SMALL Copper And Brass Pot", price: "₹6,500", subtitle: "POTS", image: "/copper_pot.png", badge: "NEW", rating: 4.9 },
    { id: 3, title: "STONEWARE Egg Holder", price: "₹1,200", originalPrice: "₹3,000", subtitle: "TABLEWARE", image: "/egg_holder.png", badge: "SALE", rating: 4.7 },
    { id: 4, title: "CRUET With Raised Design", price: "₹2,500", subtitle: "TABLEWARE", image: "/cruet_design.png", rating: 4.6 },
    { id: 5, title: "Bureau", price: "₹3,000", subtitle: "FURNITURE", image: "/prod_bureau.png", badge: "NEW", rating: 4.5 },
    { id: 6, title: "Armoire", price: "₹2,500", subtitle: "FURNITURE", image: "/prod_armoire.png", rating: 4.4 },
    { id: 7, title: "Cupboard", price: "₹1,800", subtitle: "STORAGE", image: "/prod_cupboard.png", badge: "SALE", rating: 4.3 },
    { id: 8, title: "Trundle bed", price: "₹1,800", subtitle: "BEDS", image: "/prod_trundle1.png", rating: 4.7 },
  ];

  const badgeColors: Record<string, string> = {
    HOT: "bg-linear-to-r from-orange-500 to-red-500",
    NEW: "bg-linear-to-r from-violet-600 to-purple-600",
    SALE: "bg-linear-to-r from-pink-500 to-rose-500",
  };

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
          <Link href="/shop" className="text-xs font-black text-slate-900 border-b-2 border-violet-600 pb-1">SHOP</Link>
          <Link href="/collections" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">COLLECTIONS</Link>
          <Link href="/about" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">ABOUT</Link>
        </nav>
        <div className="flex-1 flex justify-end items-center gap-2 md:gap-3">
          <button className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center hover:bg-violet-100 transition-colors">
            <Search className="w-4 h-4 text-slate-600" />
          </button>
          <button className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center hover:bg-violet-100 transition-colors">
            <User className="w-4 h-4 text-slate-600" />
          </button>
          <button className="flex items-center gap-2 text-xs md:text-sm font-bold text-white px-4 md:px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", boxShadow: "0 4px 15px rgba(124,58,237,0.35)" }}>
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">BAG (0)</span>
            <span className="sm:hidden">0</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 md:py-12">
        {/* Page Title & Breadcrumbs */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
            <span className="text-violet-500">Shop All</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 mb-4 md:mb-6">
            Our <span style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Store</span>
          </h1>
          <p className="text-slate-500 max-w-2xl text-base md:text-lg leading-relaxed">
            Discover our full range of handcrafted home decor and furniture. Each piece is designed to bring a touch of art and soul to your living space.
          </p>
        </div>

        {/* Filters & Sorting Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6 mb-8 md:mb-12 p-4 md:p-6 rounded-2xl md:rounded-3xl bg-white border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-hide">
            <button className="flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-bold whitespace-nowrap flex-shrink-0">
              <Filter className="w-3.5 h-3.5" /> All Products
            </button>
            {["Furniture", "Tableware", "Decor", "Lighting", "Textiles"].map((cat) => (
              <button key={cat} className="px-5 py-2 rounded-full border border-slate-200 text-slate-600 text-xs font-bold hover:border-violet-300 hover:text-violet-600 transition-all whitespace-nowrap flex-shrink-0">
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 self-end md:self-auto flex-shrink-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sort:</span>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-900 text-xs font-bold">
              Newest <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer flex flex-col rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="relative aspect-3/4 overflow-hidden bg-slate-50">
                <Image src={product.image} alt={product.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />

                {product.badge && (
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black text-white ${badgeColors[product.badge]}`}>
                    {product.badge}
                  </div>
                )}

                <button className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white text-pink-500 shadow-lg">
                  <Heart className="w-4 h-4" />
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button className="w-full py-4 rounded-xl text-xs font-black text-white uppercase tracking-widest shadow-2xl"
                    style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}>
                    Add to Bag
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-black text-violet-500 uppercase tracking-[0.15em]">{product.subtitle}</span>
                  <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-slate-400">{product.rating}</span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-sm mb-4 line-clamp-2 flex-1">{product.title}</h3>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-slate-900">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-400 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  <button className="w-9 h-9 rounded-full bg-slate-50 text-slate-400 hover:bg-violet-500 hover:text-white transition-all flex items-center justify-center shadow-inner">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More/Pagination */}
        <div className="flex flex-col items-center gap-4 md:gap-6 py-8 md:py-12">
          <p className="text-sm font-bold text-slate-400">Showing 8 of 48 products</p>
          <div className="w-48 md:w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="w-1/6 h-full bg-violet-500 rounded-full"></div>
          </div>
          <button className="mt-2 md:mt-4 px-8 md:px-10 py-3 md:py-4 rounded-full border-2 border-slate-900 text-slate-900 text-sm font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all duration-300">
            Load More Products
          </button>
        </div>
      </main>

      {/* Mini Newsletter inside Shop */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-16 md:mb-24">
        <div className="rounded-3xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1A0533, #4C1D95)" }}>
          <div className="relative z-10 w-full md:max-w-lg">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-violet-200 text-[10px] font-black uppercase tracking-widest mb-4 md:mb-6 border border-white/10">
              <Sparkles className="w-3 h-3" /> Special Offer
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 leading-tight">
              Get <span className="text-amber-400">30% Off</span> on<br />Your First Order
            </h2>
            <p className="text-white/50 max-w-sm mb-6 md:mb-8 text-sm md:text-base">Join our inner circle and receive exclusive offers, early access to new drops, and home styling tips.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input type="email" placeholder="Email address" className="px-5 md:px-6 py-3 md:py-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-violet-400 transition-colors w-full sm:w-72 md:w-80" />
              <button
                onClick={() => setShowModal(true)}
                className="px-6 md:px-8 py-3 md:py-4 rounded-xl bg-white text-slate-900 font-black text-sm uppercase tracking-widest hover:bg-violet-400 hover:text-white transition-all">
                ADD ME ✦
              </button>
            </div>
          </div>

          <div className="hidden sm:block relative w-48 h-48 md:w-80 md:h-80 opacity-70 md:opacity-100 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
            <div className="relative w-full h-full rounded-3xl border border-white/10 overflow-hidden backdrop-blur-sm rotate-6">
              <Image src="/cruet_design.png" alt="Promo" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Colorful Footer */}
      <footer className="w-full relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)" }}>
        {/* Decorative Blur Orbs */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-600/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="max-w-xs">
                <h3 className="text-4xl font-black mb-8" style={{ background: "linear-gradient(135deg, #A78BFA, #F472B6, #FB923C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>3.O HOME</h3>
                <p className="text-indigo-100/60 text-sm leading-relaxed mb-10">Professional grade cosmetics for everyone. Helping you feel comfortable in your own skin since day one.</p>
              </div>
              <div className="flex gap-4">
                {["IG", "TW", "FB", "PIN"].map(s => (
                  <button key={s} className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black text-indigo-100 hover:bg-white hover:text-slate-900 transition-all shadow-sm">{s}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-violet-400 uppercase tracking-widest mb-8">Explore</h4>
              <ul className="space-y-4">
                <li><Link href="/collections" className="text-xs font-bold text-indigo-100/60 hover:text-white transition-colors uppercase">Collections</Link></li>
                <li><Link href="/shop" className="text-xs font-bold text-indigo-100/60 hover:text-white transition-colors uppercase">Shop All</Link></li>
                <li><Link href="/about" className="text-xs font-bold text-indigo-100/60 hover:text-white transition-colors uppercase">About Us</Link></li>
                <li><a href="#" className="text-xs font-bold text-indigo-100/60 hover:text-white transition-colors uppercase">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-pink-400 uppercase tracking-widest mb-8">Support</h4>
              <ul className="space-y-4">
                {["Shipping Info", "Returns", "Contact Us", "FAQ"].map(l => (
                  <li key={l}><a href="#" className="text-xs font-bold text-indigo-100/60 hover:text-white transition-colors uppercase">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black tracking-[0.4em] uppercase">
            <p className="text-white/30">© 2026 <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #A78BFA, #F472B6, #FB923C, #A78BFA)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>3.O HOME</span>. ALL RIGHTS RESERVED</p>
            <div className="flex gap-10">
              <p className="text-white/30">CRAFTED BY <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #FB923C, #F472B6, #A78BFA, #FB923C)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>ZUBER</span> WITH LOVE</p>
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

            <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Exclusive Access!</h3>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              You're now part of the <span className="font-black text-slate-900">3.O HOME</span> VIP shop.
              Your first priority code: <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg font-black tracking-widest">WELCOME30</span> has been added!
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-6 rounded-2xl bg-indigo-600 text-white font-black text-sm uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Shop the Drops ✦
            </button>

            <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
              The next era of beauty starts with you.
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
            <Link href="/shop" className="text-violet-600 border-b border-slate-100 pb-4" onClick={() => setMobileMenuOpen(false)}>SHOP</Link>
            <Link href="/collections" className="text-slate-400 hover:text-slate-900 border-b border-slate-100 pb-4 transition-colors" onClick={() => setMobileMenuOpen(false)}>COLLECTIONS</Link>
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