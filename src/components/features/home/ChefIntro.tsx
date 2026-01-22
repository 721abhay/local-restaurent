"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function ChefIntro() {
    return (
        <section id="about" className="bg-white text-secondary py-20 pb-32 relative z-10">
            <div className="container mx-auto px-4 text-center max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">
                        A Warm Welcome
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-8 leading-tight text-secondary">
                        Where culinary craft meets heartfelt <br />
                        hospitality.
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-10 rounded-full" />
                    <p className="text-muted text-lg leading-relaxed mb-12">
                        Founded on the principles of seasonality and sustainability, The Elegant Plate has been the heartbeat
                        of our city&apos;s dining scene for over two decades. Our chefs work hand-in-hand with local farmers to
                        bring you a menu that changes with the tides and the harvests.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
                            <Image
                                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=2680&auto=format&fit=crop"
                                alt="Chef Julian Rossi"
                                width={100}
                                height={100}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-lg font-serif">Julian Rossi</h4>
                            <p className="text-xs uppercase tracking-widest text-muted">Executive Chef</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
