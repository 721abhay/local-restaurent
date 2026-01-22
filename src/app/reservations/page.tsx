import { ReservationCalendar } from "@/components/features/reservations/ReservationCalendar";
import { TimeSlotPicker } from "@/components/features/reservations/TimeSlotPicker";
import { ReservationForm } from "@/components/features/reservations/ReservationForm";
import Link from "next/link";
import { Sparkles, Share2, Mail } from "lucide-react";

export default function ReservationsPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF9] pb-20">

            {/* Reservations Header (Mocking The Hearth Kitchen Branding) */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {/* Reusing the primary orange for the spark icon */}
                        <Sparkles className="text-primary fill-primary" size={20} />
                        <span className="font-extrabold text-xl tracking-tight text-slate-900 uppercase">The Hearth Kitchen</span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
                        <Link href="/menu" className="hover:text-primary transition-colors">Menu</Link>
                        <Link href="/reservations" className="text-primary font-bold border-b-2 border-primary pb-1">Reservations</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Gallery</Link>
                        <Link href="#" className="hover:text-primary transition-colors">About</Link>
                    </nav>

                    <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full font-bold text-sm transition-colors shadow-lg shadow-primary/20">
                        Sign In
                    </button>
                </div>
            </header>

            {/* Page Title Area */}
            <div className="container mx-auto px-4 py-8 md:py-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-3">Advanced Booking</h1>
                <div className="flex items-center gap-3 text-sm">
                    <span className="text-gray-500">Reserve your premium dining experience</span>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-xs">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Real-time availability active
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                    {/* Left Column (Calendar & Time) */}
                    <div className="xl:col-span-7 space-y-8">
                        <ReservationCalendar />

                        {/* Available Time Slots Wrapper */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-orange-100 p-2 rounded-full text-primary">
                                    <span className="font-bold text-lg">🕓</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">Available Time Slots</h3>
                            </div>
                            <TimeSlotPicker />
                        </div>
                    </div>

                    {/* Right Column (Form) */}
                    <div className="xl:col-span-5">
                        <ReservationForm />
                    </div>

                </div>
            </div>

            {/* Footer Minimal (per Image hint) */}
            <footer className="container mx-auto px-4 py-12 mt-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-2 mb-4 md:mb-0">
                    <Sparkles className="text-primary fill-primary" size={16} />
                    <span className="font-bold text-slate-900 uppercase">The Hearth Kitchen</span>
                </div>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                    <Link href="#" className="hover:text-primary">Terms of Service</Link>
                    <Link href="#" className="hover:text-primary">Contact Us</Link>
                </div>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <button className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Share2 size={14} /></button>
                    <button className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Mail size={14} /></button>
                </div>
            </footer>
            <div className="text-center pb-8 text-[10px] text-gray-300">
                © 2023 The Hearth Kitchen. All rights reserved.
            </div>

        </main>
    );
}
