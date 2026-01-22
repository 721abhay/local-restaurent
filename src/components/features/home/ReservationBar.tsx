"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function ReservationBar() {
    return (
        <section className="bg-secondary py-20 border-t border-white/5">
            <div className="container mx-auto px-4 text-center">
                <span className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] mb-4 uppercase block">
                    Reservations
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-white mb-10">
                    Secure Your Experience
                </h2>

                <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 p-1 flex flex-col md:flex-row items-stretch">

                    {/* Date Input */}
                    <div className="flex-1 border-b md:border-b-0 md:border-r border-white/10 relative group">
                        <input
                            type="date"
                            className="w-full bg-transparent text-white p-4 outline-none font-sans uppercase tracking-widest text-sm text-center cursor-pointer opacity-0 absolute inset-0 z-10"
                        />
                        <div className="flex items-center justify-between px-6 py-5 h-full">
                            <span className="text-white/40 text-xs font-bold uppercase tracking-widest group-hover:text-white/80 transition-colors">MM / DD / YY</span>
                            <ChevronDown size={14} className="text-[#D4AF37]" />
                        </div>
                    </div>

                    {/* Time Input */}
                    <div className="flex-1 border-b md:border-b-0 md:border-r border-white/10 relative group">
                        <select className="w-full bg-transparent text-white p-4 outline-none font-sans uppercase tracking-widest text-sm text-center cursor-pointer opacity-0 absolute inset-0 z-10 appearance-none">
                            <option>18:00</option>
                            <option>19:00</option>
                            <option>20:00</option>
                        </select>
                        <div className="flex items-center justify-between px-6 py-5 h-full">
                            <span className="text-white/40 text-xs font-bold uppercase tracking-widest group-hover:text-white/80 transition-colors">00 : 00</span>
                            <ChevronDown size={14} className="text-[#D4AF37]" />
                        </div>
                    </div>

                    {/* Button */}
                    <div className="flex-[0.8]">
                        <button className="w-full h-full bg-[#D4AF37] hover:bg-[#B5952F] text-black font-bold uppercase tracking-[0.15em] text-xs px-8 py-5 transition-colors">
                            Availability
                        </button>
                    </div>

                </div>

                <p className="text-white/30 text-[10px] mt-4 tracking-wider">
                    A credit card is required to secure all bookings. Cancellation fees apply.
                </p>
            </div>
        </section>
    );
}
