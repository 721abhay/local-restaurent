"use client";

import { Cake, Users, Copy, CheckCircle, Lock } from "lucide-react";

import { useToast } from "@/components/ui/toast-context";

export function BirthdayWidget() {
    return (
        <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden mb-6">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <Cake size={120} />
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <Cake size={20} />
                    <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-md">Birthday Reward</span>
                </div>

                <h3 className="text-3xl font-extrabold mb-2">12 Days to go!</h3>
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                    Get ready for your complimentary birthday entree and dessert. We can&apos;t wait to celebrate!
                </p>

                <button
                    onClick={() => window.location.href = "/reservations"}
                    className="w-full bg-white text-primary font-bold py-3 rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
                >
                    Book Your Table
                </button>
            </div>
        </div>
    );
}

export function ReferralWidget() {
    const { toast } = useToast();

    const handleCopy = () => {
        // In real app: navigator.clipboard.writeText("savor.com/ref/ALEX850");
        toast("Referral link copied to clipboard!", "success");
    };

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-6">
            <div className="flex items-center gap-3 mb-4">
                <Users className="text-primary" size={24} />
                <h3 className="font-bold text-slate-900 text-lg">Refer a Friend</h3>
            </div>
            <p className="text-gray-500 text-sm mb-6">
                Give your friends a <span className="font-bold text-primary">$10 gift card</span> and earn 200 points when they visit!
            </p>

            <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs text-slate-900 font-mono overflow-hidden whitespace-nowrap overflow-ellipsis">
                    savor.com/ref/ALEX850
                </div>
                <button
                    onClick={handleCopy}
                    className="p-3 bg-orange-50 text-primary rounded-xl hover:bg-orange-100 transition-colors"
                >
                    <Copy size={16} />
                </button>
            </div>
        </div>
    );
}

export function BenefitsWidget() {
    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-slate-900 text-lg mb-6">Your Gold Benefits</h3>

            <div className="space-y-6">
                <div className="flex gap-4">
                    <CheckCircle className="text-primary shrink-0" size={20} />
                    <div>
                        <h4 className="font-bold text-slate-900 text-sm">1.5x Point Multiplier</h4>
                        <p className="text-xs text-gray-400 mt-1">Earn points faster on every meal.</p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <CheckCircle className="text-primary shrink-0" size={20} />
                    <div>
                        <h4 className="font-bold text-slate-900 text-sm">Priority Reservation</h4>
                        <p className="text-xs text-gray-400 mt-1">Skip the wait during peak hours.</p>
                    </div>
                </div>

                <div className="flex gap-4 opacity-50">
                    <Lock className="text-gray-400 shrink-0" size={20} />
                    <div>
                        <h4 className="font-bold text-slate-900 text-sm">Platinum Lounge Access</h4>
                        <p className="text-xs text-gray-400 mt-1">Available at 2,000 points.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
