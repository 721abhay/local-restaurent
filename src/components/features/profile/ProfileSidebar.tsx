"use client";

import { User, ShoppingBag, Settings, MapPin, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileSidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export function ProfileSidebar({ activeTab, setActiveTab }: ProfileSidebarProps) {
    const filters = [
        { id: "overview", label: "Overview", icon: User },
        { id: "orders", label: "Order History", icon: ShoppingBag },
        { id: "settings", label: "Account Settings", icon: Settings },
        { id: "address", label: "Saved Addresses", icon: MapPin },
    ];

    return (
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit">
            <div className="flex items-center gap-4 mb-8 px-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-900">Alex Johnson</h3>
                    <p className="text-xs text-gray-500">Gold Member</p>
                </div>
            </div>

            <nav className="space-y-2">
                {filters.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                            activeTab === item.id
                                ? "bg-primary text-white shadow-lg shadow-primary/20"
                                : "text-gray-500 hover:bg-gray-50 hover:text-slate-900"
                        )}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all">
                    <LogOut size={18} />
                    Sign Out
                </button>
            </div>
        </div>
    );
}
