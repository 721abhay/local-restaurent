"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

const dishes = [
    {
        id: 1,
        name: "Braised Wagyu Short Ribs",
        price: 42,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
        description: "48-hour slow cooked, truffle mash, red wine reduction.",
    },
    {
        id: 2,
        name: "Garden Harvest Risotto",
        price: 34,
        image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=2070&auto=format&fit=crop",
        description: "Seasonal pesto, aged parmesan, toasted pine nuts.",
    },
    {
        id: 3,
        name: "Pan Seared Sea Bass",
        price: 38,
        image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=2070&auto=format&fit=crop",
        description: "Lemon butter sauce, capers, wilted spinach.",
    },
    {
        id: 4,
        name: "Estate Charcuterie Board",
        price: 55,
        image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop",
        description: "House-cured meats, artisanal cheeses, honeycomb.",
    },
    {
        id: 5,
        name: "Truffle Mushroom Gnocchi",
        price: 32,
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1974&auto=format&fit=crop",
        description: "Wild mushrooms, sage butter, pecorino romano.",
    }
];

export function FeaturedDishes() {
    const [width, setWidth] = useState(0);
    const carousel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (carousel.current) {
            setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
        }
    }, []);

    return (
        <section className="bg-secondary py-24 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <span className="text-primary font-medium tracking-widest uppercase text-sm">
                            Our Favorites
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-2">
                            Featured Masterpieces
                        </h2>
                    </div>
                    <div className="hidden md:flex gap-4">
                        <button
                            onClick={() => {
                                if (carousel.current) {
                                    carousel.current.scrollBy({ left: -400, behavior: "smooth" });
                                }
                            }}
                            className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <button
                            onClick={() => {
                                if (carousel.current) {
                                    carousel.current.scrollBy({ left: 400, behavior: "smooth" });
                                }
                            }}
                            className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
                        >
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

                <motion.div ref={carousel} className="cursor-grab active:cursor-grabbing overflow-hidden">
                    <motion.div
                        drag="x"
                        dragConstraints={{ right: 0, left: -width }}
                        className="flex gap-8"
                    >
                        {dishes.map((dish) => (
                            <motion.div
                                key={dish.id}
                                className="min-w-[300px] md:min-w-[400px] group"
                            >
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                                    <Image
                                        src={dish.image}
                                        alt={dish.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-secondary/80 backdrop-blur-md px-4 py-1.5 rounded-full text-primary font-bold">
                                        ${dish.price}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                    {dish.name}
                                </h3>
                                <p className="text-muted-foreground">
                                    {dish.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
