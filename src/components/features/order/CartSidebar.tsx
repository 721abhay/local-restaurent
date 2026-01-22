"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ArrowRight } from "lucide-react";
import { OrderItem } from "@/lib/order-data";

type CartItem = OrderItem & {
    cartId: string;
    quantity: number;
    customizations?: string[];
};

interface CartSidebarProps {
    items: CartItem[];
    onUpdateQuantity: (id: string, delta: number) => void;
    onRemove: (id: string) => void;
}

export function CartSidebar({ items, onUpdateQuantity, onRemove }: CartSidebarProps) {

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 2.50;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + deliveryFee + tax;

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-fit sticky top-24">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Your Order</h2>
                <span className="bg-[#FFF8F0] text-primary text-xs font-bold px-3 py-1 rounded-full">{items.length} Items</span>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-400 mb-8 pb-4 border-b border-gray-100">
                <span>Delivery to</span>
                <span className="font-bold text-slate-900">123 Sunset Blvd</span>
            </div>

            {/* Cart Items List */}
            <div className="space-y-6 mb-8">
                {items.map((item) => (
                    <div key={item.cartId} className="flex gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden relative border border-gray-100 shrink-0">
                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                                <span className="font-bold text-slate-900 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                            {item.customizations && (
                                <p className="text-[10px] text-gray-400 mb-3 italic">{item.customizations.join(", ")}</p>
                            )}

                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3 bg-gray-50 rounded-full px-2 py-1">
                                    <button onClick={() => onUpdateQuantity(item.cartId, -1)} className="p-1 hover:bg-gray-200 rounded-full transition-colors"><Minus size={10} /></button>
                                    <span className="text-xs font-bold text-slate-900">{item.quantity}</span>
                                    <button onClick={() => onUpdateQuantity(item.cartId, 1)} className="p-1 hover:bg-gray-200 rounded-full transition-colors"><Plus size={10} /></button>
                                </div>
                                <button
                                    onClick={() => onRemove(item.cartId)}
                                    className="text-[10px] font-bold text-red-500 hover:text-red-600 uppercase transition-colors"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {items.length === 0 && (
                    <div className="text-center py-8 text-gray-400 text-sm">
                        Your cart is empty.
                    </div>
                )}
            </div>

            {/* Summary */}
            <div className="space-y-4">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Promo code"
                        className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                    />
                    <button className="bg-[#FFF8F0] text-primary font-bold px-4 rounded-xl text-sm hover:bg-orange-100 transition-colors">
                        Apply
                    </button>
                </div>

                <div className="pt-4 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-500">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                        <span>Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-900 font-extrabold text-lg pt-4 border-t border-gray-100">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                <Link href="/checkout" className="w-full">
                    <button className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-bold shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 mt-4">
                        Checkout Now <ArrowRight size={20} />
                    </button>
                </Link>
            </div>

        </div>
    );
}
