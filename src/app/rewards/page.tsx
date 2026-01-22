import { RewardsHeader } from "@/components/features/rewards/RewardsHeader";
import { PointsDashboard } from "@/components/features/rewards/PointsDashboard";
import { OffersGrid } from "@/components/features/rewards/OffersGrid";
import { BirthdayWidget, ReferralWidget, BenefitsWidget } from "@/components/features/rewards/SidebarWidgets";
import { RecentVisitsTable } from "@/components/features/rewards/RecentVisitsTable";
import Link from "next/link";
import { Sparkles, Share2, Mail } from "lucide-react";

export default function RewardsPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF9]">

            <RewardsHeader />

            <div className="container mx-auto px-4 py-12">

                {/* Welcome Banner */}
                <div className="mb-8">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Welcome back, Alex!</h1>
                    <div className="flex items-center gap-3">
                        <span className="bg-[#FFF8F0] text-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full">Gold Tier Member</span>
                        <span className="text-gray-400 text-sm">You&apos;re making great progress this month.</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Column */}
                    <div className="lg:col-span-8">
                        <PointsDashboard />
                        <div className="mt-12">
                            <OffersGrid />
                        </div>
                        <RecentVisitsTable />
                    </div>

                    {/* Sidebar Column */}
                    <div className="lg:col-span-4">
                        <BirthdayWidget />
                        <ReferralWidget />
                        <BenefitsWidget />
                    </div>
                </div>

            </div>

            {/* Footer Minimal */}
            <footer className="container mx-auto px-4 py-12 mt-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-2 mb-4 md:mb-0">
                    <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-primary transform rotate-180" />
                    <span className="font-bold text-primary uppercase">SavorRewards</span>
                </div>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                    <Link href="#" className="hover:text-primary">Terms of Service</Link>
                    <Link href="#" className="hover:text-primary">Contact Support</Link>
                </div>
                <div className="text-[10px]">
                    © 2023 Premium Restaurant Group. All rights reserved.
                </div>
            </footer>

        </main>
    );
}
