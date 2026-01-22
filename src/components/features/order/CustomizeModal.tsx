"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Check } from "lucide-react";
import { OrderItem } from "@/lib/order-data";
import { cn } from "@/lib/utils";

interface CustomizeModalProps {
    item: OrderItem | null;
    onClose: () => void;
    onConfirm: (item: OrderItem, customizations: string[], priceAdjustment: number) => void;
}

export function CustomizeModal({ item, onClose, onConfirm }: CustomizeModalProps) {
    const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
    const [extraPrice, setExtraPrice] = useState(0);

    if (!item) return null;

    const toggleAddon = (name: string, price: number) => {
        if (selectedAddons.includes(name)) {
            setSelectedAddons(prev => prev.filter(a => a !== name));
            setExtraPrice(prev => prev - price);
        } else {
            setSelectedAddons(prev => [...prev, name]);
            setExtraPrice(prev => prev + price);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="relative h-48">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white text-slate-900 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <h3 className="text-white font-bold text-2xl">{item.name}</h3>
                        <p className="text-white/80 text-sm">{item.description}</p>
                    </div>
                </div>

                <div className="p-6 max-h-[60vh] overflow-y-auto">

                    {/* Add-ons */}
                    <div className="mb-8">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Add-ons</h4>
                        <div className="space-y-3">
                            <label className={cn(
                                "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all",
                                selectedAddons.includes("Extra Sauce") ? "border-primary bg-orange-50" : "border-gray-100 hover:border-gray-200"
                            )}>
                                <span className="font-bold text-slate-900 text-sm">Extra Sauce</span>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={selectedAddons.includes("Extra Sauce")}
                                    onChange={() => toggleAddon("Extra Sauce", 1)}
                                />
                                <div className={cn(
                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                    selectedAddons.includes("Extra Sauce") ? "bg-primary border-primary text-white" : "border-gray-300"
                                )}>
                                    <Check size={12} />
                                </div>
                            </label>

                            <label className={cn(
                                "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all",
                                selectedAddons.includes("Double Cheese") ? "border-primary bg-orange-50" : "border-gray-100 hover:border-gray-200"
                            )}>
                                <span className="font-bold text-slate-900 text-sm">Double Cheese (+$2.00)</span>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={selectedAddons.includes("Double Cheese")}
                                    onChange={() => toggleAddon("Double Cheese", 2)}
                                />
                                <div className={cn(
                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                    selectedAddons.includes("Double Cheese") ? "bg-primary border-primary text-white" : "border-gray-300"
                                )}>
                                    <Check size={12} />
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Preferences */}
                    <div className="mb-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Preferences</h4>
                        <label className={cn(
                            "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all",
                            selectedAddons.includes("No Onions") ? "border-primary bg-orange-50" : "border-gray-100 hover:border-gray-200"
                        )}>
                            <span className="font-bold text-slate-900 text-sm">No Onions</span>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={selectedAddons.includes("No Onions")}
                                onChange={() => toggleAddon("No Onions", 0)}
                            />
                            <div className={cn(
                                "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                selectedAddons.includes("No Onions") ? "bg-primary border-primary text-white" : "border-gray-300"
                            )}>
                                <Check size={12} />
                            </div>
                        </label>
                    </div>

                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50">
                    <button
                        onClick={() => onConfirm(item, selectedAddons, extraPrice)}
                        className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-bold shadow-lg shadow-primary/25 transition-all"
                    >
                        Confirm & Add +${(item.price + extraPrice).toFixed(2)}
                    </button>
                </div>

            </div>
        </div>
    );
}
