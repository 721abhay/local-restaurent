"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ChefStory() {
    return (
        <section className="bg-secondary py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left: Chef Image & Quote */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 relative w-full max-w-lg lg:max-w-none"
                    >
                        <div className="relative aspect-[4/5] w-full max-w-md mx-auto grayscale hover:grayscale-0 transition-all duration-700">
                            <Image
                                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=2677&auto=format&fit=crop"
                                alt="Chef Plating Dish"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute -bottom-10 -right-4 md:-right-10 bg-[#1A1A1A] border border-[#333] p-6 max-w-[280px]">
                                <p className="font-serif text-[#D4AF37] italic text-lg leading-relaxed">
                                    &quot;Truth is the only flavor the world can&apos;t sour.&quot;
                                </p>
                                <p className="text-white/60 text-xs mt-4 uppercase tracking-widest">
                                    Chef Julian Rossi
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 text-white"
                    >
                        <span className="block text-[#D4AF37] text-xs font-bold tracking-[0.2em] mb-4 uppercase">
                            Artistry in Layers
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-10 leading-tight">
                            The Mastery of <br />
                            <span className="italic">Fine Craft</span>
                        </h2>

                        <p className="text-white/70 text-lg leading-relaxed mb-12 font-light max-w-xl">
                            Our kitchen operates not when awake, where seasonal rhythms dictate the sweetness of our fruit. We source with awareness, cook with conviction, and present with poetic intent.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                            <div>
                                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-3">Provenance</h4>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    Sourcing exclusively from biodynamic estates and the finest coastal fisheries.
                                </p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-3">Philosophy</h4>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    Meaningful dialogue between healthy traditional techniques and contemporary innovations.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
