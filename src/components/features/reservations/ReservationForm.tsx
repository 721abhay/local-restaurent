"use client";

import { FileText, MapPin, Users, PartyPopper, CheckCircle } from "lucide-react";
import { MoveRight } from "lucide-react";

import { useToast } from "@/components/ui/toast-context";

export function ReservationForm() {
    const { toast } = useToast();

    const handleBooking = () => {
        // Simulate API call
        toast("Processing reservation...", "info");
        setTimeout(() => {
            toast("Reservation confirmed! Check your email.", "success");
        }, 1500);
    };

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8">
                <FileText className="text-secondary opacity-0" size={0} />
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-bold text-lg">☰</span>
                    <h3 className="text-xl font-bold text-slate-900">Reservation Details</h3>
                </div>
            </div>

            <div className="space-y-6 flex-grow">

                {/* Branch */}
                <div>
                    <label className="block text-xs font-bold text-slate-900 mb-2">Select Branch</label>
                    <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <select className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                            <option>Downtown - Main Kitchen</option>
                            <option>Westlake - Garden View</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Party Size */}
                    <div>
                        <label className="block text-xs font-bold text-slate-900 mb-2">Party Size</label>
                        <div className="relative">
                            <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                            <select className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                                <option>4 Guests</option>
                                <option>2 Guests</option>
                                <option>6 Guests</option>
                            </select>
                        </div>
                    </div>

                    {/* Occasion */}
                    <div>
                        <label className="block text-xs font-bold text-slate-900 mb-2">Occasion</label>
                        <div className="relative">
                            <PartyPopper className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                            <select className="w-full bg-gray-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                                <option>None</option>
                                <option>Birthday</option>
                                <option>Anniversary</option>
                                <option>Business</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Special Requests */}
                <div>
                    <label className="block text-xs font-bold text-slate-900 mb-2">Special Requests</label>
                    <textarea
                        className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-none h-24 text-slate-700 placeholder:text-gray-400"
                        placeholder="Allergies, table preferences, or special notes..."
                    />
                </div>

                {/* Application Summary */}
                <div className="bg-[#FFF8F0] rounded-2xl p-6 mt-8">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Selected Slot</span>
                        <span className="text-sm font-bold text-slate-900">Sat, Oct 7 @ 06:45 PM</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Deposit Required</span>
                        <span className="text-sm font-bold text-slate-900">$0.00</span>
                    </div>

                    <button
                        onClick={handleBooking}
                        className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-bold shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2"
                    >
                        Complete Booking <MoveRight size={18} />
                    </button>
                </div>

            </div>

            {/* Footer Links */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-gray-100">
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 py-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors">
                    <span className="text-primary"><Users size={16} /></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Group Bookings (10+)</span>
                </button>
                <button className="flex-1 bg-gray-50 hover:bg-gray-100 py-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors">
                    <span className="text-primary"><CheckCircle size={16} /></span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">Private Dining</span>
                </button>
            </div>
        </div>
    );
}
