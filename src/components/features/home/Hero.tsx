"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Users } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2940&auto=format&fit=crop")',
                }}
            >
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center text-white mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="block text-primary font-medium tracking-[0.2em] mb-4 uppercase text-sm md:text-base">
                        Modern Garden Experience
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight">
                        Artisan Flavors, <br />
                        Timeless Memories.
                    </h1>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <Link
                            href="/reservations"
                            className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-primary/25 min-w-[200px]"
                        >
                            Reserve Your Table
                        </Link>
                        <Link
                            href="/menu"
                            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full text-lg font-semibold transition-all min-w-[200px] flex items-center justify-center gap-2"
                        >
                            Explore The Menu <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Quick Reservation Widget */}
            <div className="absolute bottom-10 left-4 right-4 z-20">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="bg-white text-secondary rounded-2xl shadow-2xl p-6 lg:p-8 max-w-5xl mx-auto flex flex-col lg:flex-row items-end gap-6"
                    >
                        <div className="w-full lg:flex-1">
                            <h3 className="text-xl font-serif font-bold mb-4">Quick Reservation</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="relative">
                                    <label className="block text-xs uppercase font-bold text-muted-foreground mb-1">Date</label>
                                    <div className="flex items-center border-b border-gray-200 pb-2">
                                        <Calendar size={18} className="text-primary mr-2" />
                                        <input type="date" className="w-full bg-transparent outline-none font-medium text-sm" />
                                    </div>
                                </div>
                                <div className="relative">
                                    <label className="block text-xs uppercase font-bold text-muted-foreground mb-1">Time</label>
                                    <div className="flex items-center border-b border-gray-200 pb-2">
                                        <Clock size={18} className="text-primary mr-2" />
                                        <select className="w-full bg-transparent outline-none font-medium text-sm">
                                            <option>7:00 PM</option>
                                            <option>7:30 PM</option>
                                            <option>8:00 PM</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="relative">
                                    <label className="block text-xs uppercase font-bold text-muted-foreground mb-1">Guests</label>
                                    <div className="flex items-center border-b border-gray-200 pb-2">
                                        <Users size={18} className="text-primary mr-2" />
                                        <select className="w-full bg-transparent outline-none font-medium text-sm">
                                            <option>2 People</option>
                                            <option>4 People</option>
                                            <option>6 People</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                                // In a real app, we would pass the state (date, time, guests) to the reservations page via query params.
                                // For now, we'll just redirect.
                                window.location.href = "/reservations";
                            }}
                            className="w-full lg:w-auto bg-secondary hover:bg-black text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wide transition-colors whitespace-nowrap"
                        >
                            Check Availability
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
