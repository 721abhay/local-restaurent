"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { LocationInfo } from "@/components/features/contact/LocationInfo";
import { FAQSection } from "@/components/features/contact/FAQSection";
import { ChatWidget } from "@/components/features/contact/ChatWidget";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#FDFBF9]">
            <Header />

            <main className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Page Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-amber-600 font-medium tracking-wide uppercase text-sm"
                    >
                        Get in Touch
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif text-slate-900"
                    >
                        Contact & Support
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 max-w-2xl mx-auto"
                    >
                        We'd love to hear from you. Whether you have a question about our menu, need assistance with a reservation, or want to host a private event.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    <div className="lg:col-span-2">
                        <ContactForm />
                    </div>
                    <div className="lg:col-span-1">
                        <LocationInfo />
                    </div>
                </div>

                <FAQSection />
            </main>

            <ChatWidget />

            {/* Footer Simple Mock */}
            <footer className="bg-slate-900 text-slate-400 py-12 text-center md:text-left">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-white font-serif text-lg mb-4">The Premium Kitchen</h3>
                        <p className="text-sm">Experience the finest culinary delights in a modern, elegant setting.</p>
                    </div>
                    <div>
                        <h3 className="text-white font-serif text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/menu" className="hover:text-white">Menu</a></li>
                            <li><a href="/reservations" className="hover:text-white">Reservations</a></li>
                            <li><a href="/gallery" className="hover:text-white">Gallery</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-serif text-lg mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm">
                            <li>123 Culinary Ave, NY</li>
                            <li>+1 (212) 555-0123</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-serif text-lg mb-4">Newsletter</h3>
                        <p className="text-sm mb-4">Subscribe for latest updates.</p>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/10 text-xs flex justify-between">
                    <p>&copy; 2024 The Premium Kitchen. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
