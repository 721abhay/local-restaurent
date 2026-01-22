"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, Flame } from "lucide-react";

export function TodaysSpecial() {
    return (
        <section className="bg-white py-24">
            <div className="container mx-auto px-4">
                <div className="bg-[#FDFBF7] rounded-3xl p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 shadow-sm border border-black/5">

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="aspect-square relative rounded-full overflow-hidden shadow-2xl border-8 border-white">
                            <Image
                                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1974&auto=format&fit=crop"
                                alt="Mushroom Gnocchi"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute bottom-10 -right-4 bg-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
                            <Flame className="text-primary fill-primary" />
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">Chef&apos;s Choice</span>
                                <span className="font-serif font-bold text-lg">Most Loved</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                        <span className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block">
                            Today&apos;s Special
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6 leading-tight">
                            Wild Foraged Morel <br />
                            Mushroom Gnocchi
                        </h2>
                        <p className="text-muted text-lg leading-relaxed mb-8">
                            Hand-rolled potato gnocchi tossed with wild foraged morels, mountain ramp pesto, and a drizzle of 20-year aged balsamic. Finished with toasted pine nuts and shaved pecorino.
                        </p>

                        <div className="flex gap-8 mb-10 border-t border-b border-black/5 py-6">
                            <div>
                                <span className="block text-xs uppercase font-bold text-muted-foreground mb-1">Prep Time</span>
                                <span className="font-serif text-xl font-bold text-secondary">25 Mins</span>
                            </div>
                            <div>
                                <span className="block text-xs uppercase font-bold text-muted-foreground mb-1">Calories</span>
                                <span className="font-serif text-xl font-bold text-secondary">420 Kcal</span>
                            </div>
                            <div>
                                <span className="block text-xs uppercase font-bold text-muted-foreground mb-1">Serves</span>
                                <span className="font-serif text-xl font-bold text-secondary">1 Person</span>
                            </div>
                        </div>

                        <button className="bg-secondary hover:bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-wide transition-all shadow-lg hover:shadow-xl flex items-center gap-3">
                            <ShoppingBag size={18} /> Add to Order
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
