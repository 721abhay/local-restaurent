"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, SlidersHorizontal, Leaf, WheatOff, Flame } from "lucide-react";
import { MENU_ITEMS, MenuItem } from "@/lib/constants";
import { MenuItemCard, MenuFeaturedCard } from "./MenuCards";

const FILTERS = [
    { label: "All", value: "all", icon: null },
    { label: "Vegan", value: "vegan", icon: <Leaf size={14} /> },
    { label: "Gluten Free", value: "gluten_free", icon: <WheatOff size={14} /> },
    { label: "Spicy", value: "spicy", icon: <Flame size={14} /> },
];

export function MenuGrid() {
    const [activeFilter, setActiveFilter] = useState("all");

    const appetizers = MENU_ITEMS.filter(item => item.category === "Appetizers");
    const mainCourses = MENU_ITEMS.filter(item => item.category === "Main Courses");
    const featuredMain = mainCourses.find(item => item.tags?.includes("Signature Dish"));
    const otherMains = mainCourses.filter(item => !item.tags?.includes("Signature Dish"));

    return (
        <div className="flex-1">

            {/* Top Bar: Search & Filter */}
            <div className="flex flex-col xl:flex-row gap-6 justify-between items-start xl:items-center mb-12">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <input
                        type="text"
                        placeholder="Search for dishes, ingredients..."
                        className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all ${activeFilter === filter.value
                                ? "bg-primary text-white shadow-md"
                                : "bg-white border border-gray-200 text-secondary hover:border-primary hover:text-primary"
                                }`}
                        >
                            {filter.icon}
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Section: Appetizers */}
            <div className="mb-20">
                <h2 className="text-3xl font-serif font-bold text-secondary mb-8 border-b border-gray-100 pb-4 inline-block pr-12">
                    Appetizers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {appetizers.map(item => (
                        <MenuItemCard key={item.id} item={item} />
                    ))}
                </div>
            </div>

            {/* Section: Main Courses */}
            <div className="mb-20">
                <h2 className="text-3xl font-serif font-bold text-secondary mb-8 border-b border-gray-100 pb-4 inline-block pr-12">
                    Main Courses
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Featured Item spans 2 columns */}
                    {featuredMain && <MenuFeaturedCard item={featuredMain} />}

                    {/* Other Mains */}
                    {otherMains.map(item => (
                        <div key={item.id} className="bg-white rounded-2xl p-6 border border-gray-100 flex gap-6 hover:shadow-lg transition-all items-center">
                            <div className="w-24 h-24 shrink-0 relative rounded-xl overflow-hidden">
                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-serif font-bold text-lg text-secondary">{item.name}</h4>
                                    <span className="text-primary font-bold">${item.price}</span>
                                </div>
                                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2">
                                        {item.dietary?.includes("Vegan") && <Leaf size={12} className="text-green-600" />}
                                        {item.dietary?.includes("Gluten Free") && <WheatOff size={12} className="text-amber-600" />}
                                    </div>
                                    <button className="text-[10px] font-bold uppercase text-primary tracking-widest hover:underline">
                                        Customize
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
