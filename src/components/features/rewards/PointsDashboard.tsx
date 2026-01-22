"use client";

import { Gift } from "lucide-react";

import { useToast } from "@/components/ui/toast-context";

export function PointsDashboard() {
    const { toast } = useToast();

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Points Balance */}
            <div className="flex-1 text-center md:text-left border-b md:border-b-0 md:border-r border-gray-100 pb-6 md:pb-0 md:pr-12 w-full md:w-auto">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Points Balance</h3>
                <div className="flex items-baseline justify-center md:justify-start gap-1">
                    <span className="text-6xl font-extrabold text-primary">850</span>
                    <span className="text-xl font-bold text-primary/60">PTS</span>
                </div>
            </div>

            {/* Progress */}
            <div className="flex-[2] w-full">
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h4 className="font-bold text-slate-900 text-lg">Next Reward: $10 Voucher</h4>
                        <p className="text-sm text-gray-500">Earn 150 more points to unlock</p>
                    </div>
                    <span className="text-2xl font-bold text-primary italic">85%</span>
                </div>

                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all duration-1000 w-[85%]" />
                </div>
            </div>

            {/* Action */}
            <div>
                <button
                    onClick={() => toast("Opening Rewards Catalog...", "info")}
                    className="flex items-center gap-2 bg-white border border-gray-200 hover:border-primary hover:text-primary text-slate-900 px-6 py-3 rounded-xl font-bold transition-all shadow-sm"
                >
                    <Gift size={18} /> Redeem Points
                </button>
            </div>

        </div>
    );
}
