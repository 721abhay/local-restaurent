"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye } from "lucide-react";

const CATEGORIES = ["All", "Food", "Interior", "Events"];

const GALLERY_ITEMS = [
    { id: 1, src: "https://images.unsplash.com/photo-1546272989-40c92939c6c2?q=80&w=2574&auto=format&fit=crop", category: "Food", alt: "Salmon Dish" },
    { id: 2, src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2670&auto=format&fit=crop", category: "Food", alt: "Cocktail" },
    { id: 3, src: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2670&auto=format&fit=crop", category: "Interior", alt: "Chef Plating" },
    { id: 4, src: "https://images.unsplash.com/photo-1616486338812-3a4772bb7791?q=80&w=2672&auto=format&fit=crop", category: "Interior", alt: "Cozy Corner" },
    { id: 5, src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2487&auto=format&fit=crop", category: "Food", alt: "Burger" },
    { id: 6, src: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?q=80&w=2574&auto=format&fit=crop", category: "Food", alt: "Molten Cake" },
];

export function GalleryGrid() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(item => item.category === activeCategory);

    return (
        <div className="mb-24">
            {/* Filters & Action */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                <div className="flex bg-white rounded-full p-1 shadow-sm border border-gray-100">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${activeCategory === cat
                                    ? "bg-primary text-white shadow-md"
                                    : "text-gray-500 hover:text-slate-900"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <button className="bg-[#1A1A1A] text-white px-6 py-3 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-lg">
                    <Eye size={16} /> 360° Virtual Tour
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                    <div key={item.id} className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer">
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                ))}
            </div>
        </div>
    );
}
