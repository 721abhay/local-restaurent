"use client";

import { CheckoutForm } from "@/components/features/checkout/CheckoutForm";
import { OrderSummary } from "@/components/features/checkout/OrderSummary";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock cart items for demonstration (in a real app, these would come from context)
const MOCK_CART_ITEMS = [
    {
        id: "1",
        cartId: "mock_1",
        name: "Braised Wagyu Short Ribs",
        description: "Slow-braised premium wagyu with truffle potato puree and red wine reduction.",
        price: 42.00,
        category: "Main Course",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
        quantity: 1,
        customizations: ["Medium Rare", "Extra Truffle Mash"]
    },
    {
        id: "3",
        cartId: "mock_2",
        name: "Pan Seared Sea Bass",
        description: "Fresh sea bass with lemon-caper butter and seasonal roasted vegetables.",
        price: 38.00,
        category: "Main Course",
        image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=2070&auto=format&fit=crop",
        quantity: 1
    }
];

export default function CheckoutPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF9] pt-24 pb-20">
            <div className="container mx-auto px-4">
                <div className="mb-8">
                    <Link href="/order" className="text-gray-500 hover:text-slate-900 transition-colors flex items-center gap-2 text-sm font-bold mb-4">
                        <ArrowLeft size={16} /> Back to Menu
                    </Link>
                    <h1 className="text-4xl font-extrabold text-slate-900">Checkout</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Forms */}
                    <div className="lg:col-span-7">
                        <CheckoutForm />
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-5">
                        <OrderSummary items={MOCK_CART_ITEMS} />
                    </div>
                </div>
            </div>
        </main>
    );
}
