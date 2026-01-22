import { GalleryGrid } from "@/components/features/gallery/GalleryGrid";
import { ReviewSection } from "@/components/features/gallery/ReviewSection";
import Link from "next/link";
import { Sparkles, Share2, Mail, User, Twitter, Instagram, Facebook, MapPin, Phone } from "lucide-react";

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF9] pb-20">

            {/* Header (Branding The Golden Bistro) */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {/* Similar triangle icon logic */}
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-primary" />
                        <span className="font-extrabold text-xl tracking-tight text-slate-900 uppercase">The Golden Bistro</span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-500">
                        <Link href="#" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/menu" className="hover:text-primary transition-colors">Menu</Link>
                        <Link href="/reservations" className="hover:text-primary transition-colors">Reservations</Link>
                        <Link href="/gallery" className="text-primary border-b-2 border-primary pb-1">Gallery</Link>
                        <Link href="#" className="hover:text-primary transition-colors">About</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-wide transition-colors shadow-lg shadow-primary/20">
                            Book a Table
                        </button>
                        <button className="w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                            <User size={14} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Page Title */}
            <div className="container mx-auto px-4 py-16">
                <div className="flex justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Gallery & Impressions</h1>
                        <p className="text-gray-500 leading-relaxed text-lg">
                            Discover the artistry of our cuisine and the soul of our space through our visual ecosystem.
                        </p>
                    </div>
                </div>

                {/* Grid Component */}
                <GalleryGrid />

                {/* Reviews Component */}
                <ReviewSection />

            </div>

            {/* Footer */}
            <footer className="container mx-auto px-4 pt-12 pb-8 border-t border-gray-100 mt-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-primary" />
                            <span className="font-extrabold text-sm tracking-tight text-slate-900 uppercase">The Golden Bistro</span>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed mb-6">
                            Crafting unforgettable culinary journeys with passion and the finest local ingredients since 1998.
                        </p>
                        <div className="flex gap-2">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-colors cursor-pointer"><Instagram size={14} /></div>
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-colors cursor-pointer"><Twitter size={14} /></div>
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-colors cursor-pointer"><Facebook size={14} /></div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 text-sm mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-xs text-gray-500 font-medium">
                            <li>Our Story</li>
                            <li>Menu</li>
                            <li>Reservations</li>
                            <li>Careers</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 text-sm mb-6">Visit Us</h4>
                        <ul className="space-y-4 text-xs text-gray-500 font-medium">
                            <li>123 Gourmet Lane, <br />Culinary Arts District</li>
                            <li>Daily: 11:00 AM - 11:00 PM</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-[10px] text-gray-300">
                    © 2024 The Golden Bistro. All rights reserved.
                </div>
            </footer>

        </main>
    );
}
