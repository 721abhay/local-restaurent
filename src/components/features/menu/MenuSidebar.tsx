"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const categories = [
    { name: "Appetizers", count: 12 },
    { name: "Main Courses", count: 18 },
    { name: "Sides & Salads", count: 8 },
    { name: "Desserts", count: 6 },
    { name: "Signature Cocktails", count: 10 },
];

export function MenuSidebar() {
    return (
        <aside className="w-full lg:w-72 shrink-0 space-y-12">

            {/* Categories */}
            <div>
                <h3 className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-8">
                    Categories
                </h3>
                <ul className="space-y-2">
                    {categories.map((cat, idx) => (
                        <motion.li
                            key={cat.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <button className="flex w-full items-center justify-between group py-3 text-secondary hover:text-primary transition-colors">
                                <span className="font-serif font-medium text-lg lg:text-xl group-hover:translate-x-2 transition-transform">
                                    {cat.name}
                                </span>
                                <span className="bg-gray-100 text-muted-foreground text-xs font-bold px-2 py-1 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                                    {cat.count}
                                </span>
                            </button>
                        </motion.li>
                    ))}
                </ul>
            </div>

            {/* Chef's Recommendation */}
            <div className="bg-[#FFF8F0] p-8 rounded-3xl border border-primary/10 relative overflow-hidden">
                <div className="relative z-10">
                    <span className="text-primary text-xs font-bold italic mb-2 block">Chef&apos;s Recommendation</span>
                    <h4 className="font-serif font-bold text-xl text-secondary mb-4">Spring Foraging Menu</h4>
                    <button className="text-primary text-xs font-bold uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all pb-1">
                        View Seasonal Special
                    </button>
                </div>
                {/* Decorative Circle */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full z-0" />
            </div>

        </aside>
    );
}
