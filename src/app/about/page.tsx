"use client";

import Link from "next/link";
import Image from "next/image";
import {
   ShoppingBag,
   Search,
   User,
   ArrowRight,
   Heart,
   Globe,
   Award,
   Users,
   Compass,
   X,
   CheckCircle2,
   Menu
} from "lucide-react";
import { useState } from "react";

export default function AboutPage() {
   const [showModal, setShowModal] = useState(false);
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
               <Link href="/collections" className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">COLLECTIONS</Link>
               <Link href="/about" className="text-xs font-black text-slate-900 border-b-2 border-violet-600 pb-1 uppercase tracking-widest">ABOUT</Link>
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

         <main className="flex-1">
            {/* Hero Section - Featuring Telangana Secretariat */}
            <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-white">
                  {/* Using your high-resolution Telangana Secretariat image */}
                  <Image
                     src="/"
                     alt=""
                     fill
                     className="object-cover opacity-80 transition-all duration-1000 ease-in-out hover:scale-110 brightness-105"
                     priority
                  />
                  {/* White overlay to wash the image */}
                  <div className="absolute inset-0 bg-white/60"></div>
                  <div className="absolute inset-0 bg-linear-to-b from-white/20 via-white/10 to-white/80"></div>
               </div>

               <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl">
                  <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 rounded-full bg-violet-100 border border-violet-200 text-violet-700 text-[10px] font-black uppercase tracking-[0.4em] mb-8 md:mb-12 transform hover:scale-105 transition-transform cursor-default">
                     <Compass className="w-4 h-4 text-amber-500" /> Inspired by Heritage
                  </div>

                  <h1 className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[10rem] font-black text-slate-900 tracking-tighter mb-6 md:mb-10 leading-[0.9]" style={{ fontFamily: "'Playfair Display', serif" }}>
                     Our <br />
                     <span className="italic" style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Philosophy</span>
                  </h1>

                  <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-xl md:text-2xl leading-relaxed font-medium">
                     Defining the next era of <span className="text-slate-900 font-black border-b-2 border-violet-500">Beauty</span>. Cosmetics that fit your skin, your style, and your soul.
                  </p>
               </div>
            </section>

            {/* Content Section 1: The Why */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16 md:py-32 grid md:grid-cols-2 gap-12 md:gap-24 items-center">
               <div className="space-y-6 md:space-y-8">
                  <div className="w-12 h-1 bg-violet-500"></div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                     Beyond the <span style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Surface</span>
                  </h2>
                  <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                     At 3.O HOME, we don't just create furniture. We curate emotions. Every piece in our collection is a testament to the relationship between traditional art and modern living.
                  </p>
                  <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                     Our studio works directly with master artisans to ensure that every object is as functional as it is soul-stirring.
                  </p>
                  <div className="grid grid-cols-2 gap-6 md:gap-8 pt-4 md:pt-8">
                     <div className="space-y-2">
                        <p className="text-3xl md:text-4xl font-black text-slate-900">100%</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Handcrafted</p>
                     </div>
                     <div className="space-y-2">
                        <p className="text-3xl md:text-4xl font-black text-slate-900">12+</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Artisan Hubs</p>
                     </div>
                  </div>
               </div>
               <div className="relative">
                  <div className="absolute -inset-4 bg-linear-to-tr from-violet-500 to-pink-500 rounded-3xl blur-2xl opacity-10"></div>
                  <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-2">
                     <Image src="/diary_nyc.png" alt="Workshop" fill className="object-cover" />
                  </div>
                  <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white rounded-3xl shadow-2xl p-6 flex flex-col justify-center items-center text-center -rotate-6">
                     <Heart className="w-8 h-8 text-pink-500 mb-2" />
                     <p className="text-[10px] font-black uppercase tracking-widest">Cruelty Free</p>
                  </div>
               </div>
            </section>

            {/* Values Section */}
            <section className="w-full bg-slate-900 py-16 md:py-32 text-white">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 text-center mb-12 md:mb-24">
                  <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 md:mb-6 tracking-tight">Our Core Values</h2>
                  <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base">The principles that guide every creation at 3.O HOME.</p>
               </div>

               <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-12">
                  {[
                     { icon: <Compass className="w-8 h-8" />, title: "Exploration", desc: "Constant searching for new forms, materials, and stories to tell through design.", color: "#7C3AED" },
                     { icon: <Globe className="w-8 h-8" />, title: "Responsibility", desc: "Commitment to sustainable practices and empowering small artisan communities worldwide.", color: "#EC4899" },
                     { icon: <Award className="w-8 h-8" />, title: "Excellence", desc: "Unyielding standards of quality, from the first sketch to the final delivery.", color: "#F59E0B" }
                  ].map((value, i) => (
                     <div key={i} className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 group">
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110" style={{ background: value.color }}>
                           {value.icon}
                        </div>
                        <h3 className="text-2xl font-black mb-4">{value.title}</h3>
                        <p className="text-white/40 leading-relaxed text-sm">{value.desc}</p>
                     </div>
                  ))}
               </div>
            </section>

            {/* Team / Community Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16 md:py-32">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-12 mb-10 md:mb-20">
                  <div>
                     <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Meet the <span className="text-violet-500">Visionaries</span></h2>
                     <p className="text-slate-400 mt-3 md:mt-4 max-w-md text-sm md:text-base">Our team is a diverse collective of designers, artists, and strategists.</p>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-black text-slate-900 border-b-2 border-slate-900 pb-1 hover:text-violet-600 hover:border-violet-600 transition-all whitespace-nowrap">
                     Join our team <ArrowRight className="w-4 h-4" />
                  </button>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                     { name: "Zuber", role: "Creative Director", img: "/copper_pot.png" }, // Using existing assets as placeholders
                     { name: "Mahetaab", role: "Head of Design", img: "/prod_bureau.png" },
                     { name: "srinivas", role: "Artisan Liaison", img: "/stoneware_spoon.png" },
                     { name: "Nehan", role: "Sustainability", img: "/prod_armoire.png" }
                  ].map((member, i) => (
                     <div key={i} className="group">
                        <div className="aspect-square rounded-3xl overflow-hidden mb-6 bg-slate-100 grayscale hover:grayscale-0 transition-all duration-700 shadow-lg">
                           <Image src={member.img} alt={member.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                        </div>
                        <h4 className="font-extrabold text-slate-900">{member.name}</h4>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{member.role}</p>
                     </div>
                  ))}
               </div>
            </section>

            {/* CTA Section */}
            <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pb-16 md:pb-32">
               <div className="rounded-3xl md:rounded-[4rem] p-10 sm:p-16 md:p-32 text-center relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899, #7C3AED)" }}>
                  <div className="relative z-10">
                     <h2 className="text-2xl sm:text-4xl md:text-7xl font-black text-white mb-8 md:mb-12 tracking-tighter" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Ready to find<br />your true match?
                     </h2>
                     <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                        <Link href="/shop" className="inline-flex items-center gap-3 md:gap-4 px-8 md:px-12 py-4 md:py-6 rounded-full bg-white text-slate-900 text-base md:text-lg font-black hover:scale-105 transition-all shadow-2xl">
                           Explore Our Store <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button 
                           onClick={() => setShowModal(true)}
                           className="px-8 md:px-12 py-4 md:py-6 rounded-full bg-slate-900 text-white text-base md:text-lg font-black hover:scale-105 transition-all shadow-2xl uppercase tracking-widest">
                           ADD ME
                        </button>
                     </div>
                  </div>
                  {/* Decorative objects */}
                  <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
               </div>
            </section>
         </main>

         {/* Colorful Footer */}
         <footer className="w-full relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)" }}>
            {/* Decorative Blur Orbs */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-600/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2"></div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10">
               <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
                  <h3 className="text-4xl font-black" style={{ background: "linear-gradient(135deg, #A78BFA, #F472B6, #FB923C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>3.O HOME</h3>
                  <nav className="flex gap-12 text-[10px] font-black text-indigo-100/60 uppercase tracking-[0.2em]">
                     <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
                     <Link href="/collections" className="hover:text-white transition-colors">Collections</Link>
                     <Link href="/about" className="hover:text-white transition-colors">About</Link>
                     <a href="#" className="hover:text-white transition-colors">Press</a>
                  </nav>
               </div>
               <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black tracking-[0.3em] uppercase">
                  <p className="text-white/30">© 2026 <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #A78BFA, #F472B6, #FB923C, #A78BFA)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>3.O HOME</span>. ALL RIGHTS RESERVED</p>
                  <div className="flex gap-4 items-center">
                     <Users className="w-4 h-4 text-violet-400" />
                     <span className="text-white/30">CRAFTED BY <span className="animate-pulse" style={{ background: "linear-gradient(90deg, #FB923C, #F472B6, #A78BFA, #FB923C)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>ZUBER</span> WITH LOVE</span>
                  </div>
               </div>
            </div>
         </footer>
         {/* Response Modal */}
         {showModal && (
           <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
             <div className="relative w-full max-w-lg bg-white rounded-[3rem] p-12 text-center shadow-2xl overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-300">
               {/* Decorative Orbs inside Modal */}
               <div className="absolute top-0 left-0 w-32 h-32 bg-amber-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
               <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
               
               <button 
                 onClick={() => setShowModal(false)}
                 className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-50 transition-colors"
               >
                 <X className="w-6 h-6 text-slate-400" />
               </button>
               
               <div className="mb-8 flex justify-center">
                 <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                   <CheckCircle2 className="w-10 h-10 text-amber-600" />
                 </div>
               </div>
               
               <h3 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Our Promise!</h3>
               <p className="text-slate-500 mb-10 leading-relaxed text-lg">
                 You've joined the <span className="font-black text-slate-900">3.O HOME</span> community. 
                 By selecting <span className="italic font-bold">ADD ME</span>, you're choosing a world of conscious beauty and sustainable luxury.
               </p>
               
               <button 
                 onClick={() => setShowModal(false)}
                 className="w-full py-6 rounded-2xl bg-amber-600 text-white font-black text-sm uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg shadow-amber-600/20"
               >
                 Let's Create Together
               </button>
               
               <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                 Founded on soul. Driven by you.
               </p>
             </div>
           </div>
         )}

         {/* Mobile Menu */}
         {mobileMenuOpen && (
            <div className="fixed inset-0 z-200 flex flex-col bg-white animate-in slide-in-from-left duration-300">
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
                  <Link href="/collections" className="text-slate-400 hover:text-slate-900 border-b border-slate-100 pb-4 transition-colors" onClick={() => setMobileMenuOpen(false)}>COLLECTIONS</Link>
                  <Link href="/about" className="text-violet-600 border-b border-slate-100 pb-4" onClick={() => setMobileMenuOpen(false)}>ABOUT</Link>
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