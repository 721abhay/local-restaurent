"use client";

import { ShoppingBag, Star, Calendar } from "lucide-react";

export function ProfileOverview() {
    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Orders</p>
                        <h3 className="text-2xl font-extrabold text-slate-900">24</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                        <Star size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Loyalty Points</p>
                        <h3 className="text-2xl font-extrabold text-slate-900">850</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-primary">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Member Since</p>
                        <h3 className="text-2xl font-extrabold text-slate-900">Dec 2022</h3>
                    </div>
                </div>
            </div>

            {/* Recent Activity / Banner */}
            <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-2">Gold Member Status</h3>
                    <p className="text-white/80 max-w-lg mb-6">
                        You are just 150 points away from reaching Platinum status! Unlock exclusive lounge access and priority reservations.
                    </p>
                    <div className="h-2 bg-white/20 rounded-full max-w-md overflow-hidden mb-2">
                        <div className="h-full bg-white w-[85%] rounded-full" />
                    </div>
                    <p className="text-xs font-bold tracking-widest text-white/60">850 / 1000 POINTS</p>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
            </div>
        </div>
    );
}
