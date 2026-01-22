"use client";

import Image from "next/image";
import { Heart, MoveRight, Leaf, Flame, WheatOff } from "lucide-react";
import { MenuItem } from "@/lib/constants";
import { useToast } from "@/components/ui/toast-context";

export function MenuItemCard({ item }: { item: MenuItem }) {
    const { toast } = useToast();

    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                    onClick={() => toast("Added to Favorites", "success")}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-secondary hover:text-red-500 hover:scale-110 transition-all shadow-sm"
                >
                    <Heart size={18} />
                </button>
                {item.tags?.includes("Popular") && (
                    <span className="absolute bottom-4 left-4 bg-white text-secondary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                        Popular
                    </span>
                )}
                {item.tags?.includes("Spicy") && (
                    <span className="absolute bottom-4 left-4 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                        Spicy
                    </span>
                )}
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif font-bold text-xl text-secondary">{item.name}</h3>
                    <span className="text-primary font-bold text-xl">${item.price}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {item.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <div className="flex gap-2">
                        {item.dietary?.includes("Vegan") && <Leaf size={16} className="text-green-600" />}
                        {item.dietary?.includes("Gluten Free") && <WheatOff size={16} className="text-amber-600" />}
                        {item.dietary?.includes("Spicy") && <Flame size={16} className="text-red-500" />}
                    </div>
                    <button
                        onClick={() => toast(`Viewing details for ${item.name}`, "info")}
                        className="text-secondary text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2"
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}

export function MenuFeaturedCard({ item }: { item: MenuItem }) {
    const { toast } = useToast();

    return (
        <div className="col-span-1 md:col-span-2 bg-white rounded-3xl overflow-hidden border border-primary/10 shadow-lg flex flex-col md:flex-row group">
            <div className="md:w-1/2 relative min-h-[300px] md:min-h-0">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6">
                    <span className="bg-[#FFF8F0] text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-md">
                        Signature Dish
                    </span>
                </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#FDFBF7]">
                <div className="flex justify-between items-start mb-6">
                    <h3 className="font-serif font-extrabold text-3xl md:text-4xl text-secondary">{item.name}</h3>
                    <span className="text-primary font-bold text-3xl">${item.price}</span>
                </div>
                <p className="text-secondary/70 italic text-lg leading-relaxed mb-10">
                    {item.description}
                </p>

                <div className="flex items-center gap-6">
                    <button
                        onClick={() => toast("Opening customization options...", "info")}
                        className="bg-secondary hover:bg-black text-white px-8 py-3 rounded-full font-bold uppercase tracking-wide text-xs transition-all shadow-lg hover:shadow-xl"
                    >
                        Select Options
                    </button>
                    <button
                        onClick={() => toast(`Viewing details for ${item.name}`, "info")}
                        className="flex items-center gap-2 text-secondary font-bold uppercase text-xs tracking-widest hover:text-primary transition-colors"
                    >
                        Full Details <MoveRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
