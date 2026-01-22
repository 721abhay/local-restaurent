"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Plus, Truck, Package, Bell } from "lucide-react";
import { ORDER_ITEMS, OrderItem } from "@/lib/order-data";
import { CartSidebar } from "@/components/features/order/CartSidebar";
import { CustomizeModal } from "@/components/features/order/CustomizeModal";

const CATEGORIES = ["All Items", "Popular", "Appetizers", "Main Course", "Desserts", "Beverages"];

import { useToast } from "@/components/ui/toast-context";

export default function OrderPage() {
    const { toast } = useToast();
    const [activeCategory, setActiveCategory] = useState("All Items");
    const [cart, setCart] = useState<(OrderItem & { cartId: string; quantity: number; customizations?: string[] })[]>([]);
    const [customizingItem, setCustomizingItem] = useState<OrderItem | null>(null);

    // Filter Items
    const filteredItems = activeCategory === "All Items"
        ? ORDER_ITEMS
        : ORDER_ITEMS.filter(item => item.category === activeCategory);

    // Cart Handlers
    const addToCart = (item: OrderItem, customizations: string[] = [], priceAdj = 0) => {
        const newItem = {
            ...item,
            price: item.price + priceAdj,
            cartId: Math.random().toString(36).substr(2, 9),
            quantity: 1,
            customizations
        };
        setCart(prev => [...prev, newItem]);
        setCustomizingItem(null);
        toast(`${item.name} added to order`, "success");
    };

    const removeFromCart = (cartId: string) => {
        setCart(prev => prev.filter(item => item.cartId !== cartId));
        toast("Item removed from order", "info");
    };

    const updateQuantity = (cartId: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.cartId === cartId) {
                return { ...item, quantity: Math.max(1, item.quantity + delta) };
            }
            return item;
        }));
    };

    return (
        <main className="min-h-screen bg-[#FDFBF9] pt-24 pb-20">

            {/* Top Bar */}
            <div className="container mx-auto px-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <h1 className="text-4xl font-extrabold text-slate-900">Online Ordering</h1>

                <div className="flex items-center gap-4 bg-white p-1 rounded-full border border-gray-100 shadow-sm">
                    <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-[#1A1A1A] text-white text-sm font-bold transition-all shadow-md">
                        <Truck size={16} /> Delivery
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 rounded-full text-gray-500 hover:text-slate-900 text-sm font-bold transition-all">
                        <Package size={16} /> Pickup
                    </button>
                </div>

                <div className="relative w-full md:w-auto md:min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search dishes..."
                        className="w-full bg-white border border-gray-100 rounded-full pl-12 pr-4 py-3 text-sm outline-none focus:border-primary transition-all shadow-sm"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Menu Grid */}
                    <div className="lg:col-span-8">
                        {/* Categories */}
                        <div className="flex flex-wrap gap-3 mb-12">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${activeCategory === cat
                                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                                        : "bg-white border md:border-transparent border-gray-100 text-gray-500 hover:text-slate-900 hover:bg-white hover:shadow-sm"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredItems.map(item => (
                                <div key={item.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
                                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                                        <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                                        {item.bestseller && (
                                            <span className="absolute top-3 left-3 bg-[#FFF8F0] text-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow-sm">
                                                Bestseller
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-slate-900 text-lg">{item.name}</h3>
                                        <span className="font-bold text-primary text-lg">${item.price.toFixed(2)}</span>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 h-10">
                                        {item.description}
                                    </p>
                                    <button
                                        onClick={() => setCustomizingItem(item)}
                                        className="w-full bg-[#F5F5F5] hover:bg-slate-900 hover:text-white text-slate-900 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                                    >
                                        <Plus size={16} /> Add to Order
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cart Sidebar */}
                    <div className="lg:col-span-4">
                        <CartSidebar
                            items={cart}
                            onUpdateQuantity={updateQuantity}
                            onRemove={removeFromCart}
                        />
                    </div>

                </div>
            </div>

            {/* Modals */}
            <CustomizeModal
                item={customizingItem}
                onClose={() => setCustomizingItem(null)}
                onConfirm={addToCart}
            />

        </main>
    );
}
