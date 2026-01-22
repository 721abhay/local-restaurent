"use client";

import Link from "next/link";
import Image from "next/image";
import { LogOut, User } from "lucide-react";

export function RewardsHeader() {
    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-primary transform rotate-180" />
                    <span className="font-extrabold text-xl tracking-tight text-slate-900">SavorRewards</span>
                </div>

                {/* Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-500">
                    <Link href="#" className="text-slate-900">Home</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Rewards Shop</Link>
                    <Link href="#" className="hover:text-primary transition-colors">History</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Settings</Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full font-bold text-xs transition-colors shadow-lg shadow-primary/20">
                        Log Out
                    </button>
                    <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden relative">
                        <Image
                            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2574&auto=format&fit=crop"
                            alt="User"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}
