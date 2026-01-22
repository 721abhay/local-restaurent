"use client";

import Image from "next/image";
import { OrderItem } from "@/lib/order-data";

type CartItem = OrderItem & {
    cartId: string;
    quantity: number;
    customizations?: string[];
};

interface OrderSummaryProps {
    items: CartItem[];
}

export function OrderSummary({ items }: OrderSummaryProps) {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 2.50;
    const tax = subtotal * 0.1;
    const total = subtotal + deliveryFee + tax;

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-8">
                {items.map((item) => (
                    <div key={item.cartId} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-xl overflow-hidden relative border border-gray-100 shrink-0">
                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">{item.name} <span className="text-gray-400 font-normal">x {item.quantity}</span></p>
                                {item.customizations && (
                                    <p className="text-[10px] text-gray-400 italic">{item.customizations.join(", ")}</p>
                                )}
                            </div>
                        </div>
                        <span className="font-bold text-slate-900 text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-gray-500 text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold text-xl pt-4 border-t border-gray-100">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            <p className="text-[10px] text-gray-400 mt-6 text-center">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
            </p>
        </div>
    );
}
