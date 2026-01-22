"use client";

import { useToast } from "@/components/ui/toast-context";
import { MapPin, CreditCard, Wallet, Smartphone, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const ADDRESSES = [
    {
        id: "addr_1",
        label: "Home",
        line1: "123 Maple Street, Apt 4B",
        line2: "New York, NY 10001",
    },
    {
        id: "addr_2",
        label: "Office",
        line1: "456 Corporate Blvd, Suite 200",
        line2: "New York, NY 10010",
    }
];

export function CheckoutForm() {
    const { toast } = useToast();
    const router = useRouter();
    const [selectedAddress, setSelectedAddress] = useState("addr_1");
    const [paymentMethod, setPaymentMethod] = useState("card");

    const handlePlaceOrder = () => {
        toast("Processing your payment...", "info");
        setTimeout(() => {
            toast("Order placed successfully!", "success");
            router.push("/profile");
        }, 2000);
    };

    return (
        <div className="space-y-8">
            {/* Delivery Address */}
            <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900">Delivery Address</h3>
                    <button onClick={() => toast("Adding new address...", "info")} className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                        <Plus size={16} /> Add New
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ADDRESSES.map((addr) => (
                        <label
                            key={addr.id}
                            className={`cursor-pointer border-2 rounded-2xl p-4 transition-all ${selectedAddress === addr.id
                                    ? "border-primary bg-orange-50/30"
                                    : "border-gray-50 hover:border-gray-200"
                                }`}
                        >
                            <input
                                type="radio"
                                name="address"
                                className="hidden"
                                checked={selectedAddress === addr.id}
                                onChange={() => setSelectedAddress(addr.id)}
                            />
                            <div className="flex gap-3">
                                <MapPin size={18} className={selectedAddress === addr.id ? "text-primary" : "text-gray-400"} />
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{addr.label}</p>
                                    <p className="text-xs text-gray-500 mt-1">{addr.line1}</p>
                                    <p className="text-xs text-gray-500">{addr.line2}</p>
                                </div>
                            </div>
                        </label>
                    ))}
                </div>
            </section>

            {/* Payment Method */}
            <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Payment Method</h3>

                <div className="space-y-3">
                    <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-orange-50/30' : 'border-gray-50 hover:border-gray-200'}`}>
                        <div className="flex items-center gap-4">
                            <CreditCard size={20} className={paymentMethod === 'card' ? 'text-primary' : 'text-gray-400'} />
                            <span className="text-sm font-bold text-slate-900">Credit / Debit Card</span>
                        </div>
                        <input type="radio" name="payment" className="accent-primary" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                    </label>

                    <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'apple' ? 'border-primary bg-orange-50/30' : 'border-gray-50 hover:border-gray-200'}`}>
                        <div className="flex items-center gap-4">
                            <Smartphone size={20} className={paymentMethod === 'apple' ? 'text-primary' : 'text-gray-400'} />
                            <span className="text-sm font-bold text-slate-900">Apple Pay</span>
                        </div>
                        <input type="radio" name="payment" className="accent-primary" checked={paymentMethod === 'apple'} onChange={() => setPaymentMethod('apple')} />
                    </label>

                    <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'border-primary bg-orange-50/30' : 'border-gray-50 hover:border-gray-200'}`}>
                        <div className="flex items-center gap-4">
                            <Wallet size={20} className={paymentMethod === 'wallet' ? 'text-primary' : 'text-gray-400'} />
                            <span className="text-sm font-bold text-slate-900">Savor Wallet (Balance: $45.00)</span>
                        </div>
                        <input type="radio" name="payment" className="accent-primary" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                    </label>
                </div>
            </section>

            <button
                onClick={handlePlaceOrder}
                className="w-full bg-primary hover:bg-primary-hover text-white py-5 rounded-2xl font-bold shadow-xl shadow-primary/30 transition-all text-lg flex items-center justify-center gap-3"
            >
                Place Your Order
            </button>
        </div>
    );
}
