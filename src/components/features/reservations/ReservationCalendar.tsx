"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Mock generating days for October 2023 for visual matching
const DATES = [
    { day: 28, current: false }, { day: 29, current: false }, { day: 30, current: false }, { day: 1, current: true }, { day: 2, current: true }, { day: 3, current: true }, { day: 4, current: true },
    { day: 5, current: true }, { day: 6, current: true, selected: false }, { day: 7, current: true, selected: true }, { day: 8, current: true }, { day: 9, current: true }, { day: 10, current: true }, { day: 11, current: true },
    { day: 12, current: true }, { day: 13, current: true }, { day: 14, current: true }, { day: 15, current: true }, { day: 16, current: true }, { day: 17, current: true, disabled: true }, { day: 18, current: true },
    { day: 19, current: true }, { day: 20, current: true }, { day: 21, current: true }, { day: 22, current: true }, { day: 23, current: true }, { day: 24, current: true }, { day: 25, current: true },
    { day: 26, current: true }, { day: 27, current: true }, { day: 28, current: true }, { day: 29, current: false }, { day: 30, current: false }, { day: 31, current: false }, { day: 1, current: false }
];

export function ReservationCalendar() {
    const [selectedDate, setSelectedDate] = useState<number>(7);

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <CalendarIcon className="text-primary" />
                    <h3 className="text-xl font-bold text-slate-900">Select a Date</h3>
                </div>

                <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-full text-slate-700">
                    <button className="p-1 hover:bg-gray-200 rounded-full transition-colors"><ChevronLeft size={16} /></button>
                    <span className="font-bold text-sm uppercase tracking-wide">October 2023</span>
                    <button className="p-1 hover:bg-gray-200 rounded-full transition-colors"><ChevronRight size={16} /></button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-7 mb-4">
                {DAYS.map(day => (
                    <div key={day} className="text-center text-xs font-bold text-gray-500 uppercase tracking-wider py-2">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-2 lg:gap-4">
                {DATES.map((date, i) => (
                    <button
                        key={i}
                        disabled={!date.current || date.disabled}
                        onClick={() => date.current && setSelectedDate(date.day)}
                        className={cn(
                            "h-12 w-12 lg:h-16 lg:w-16 rounded-2xl flex flex-col items-center justify-center text-sm transition-all duration-200",
                            !date.current && "text-gray-300 cursor-default",
                            date.current && "text-slate-700 hover:bg-gray-50 font-medium",
                            date.disabled && "bg-gray-100 text-gray-400 cursor-not-allowed",
                            selectedDate === date.day && date.current && "bg-primary text-white shadow-lg shadow-primary/30 scale-110 hover:bg-primary"
                        )}
                    >
                        {date.day}
                    </button>
                ))}
            </div>

        </div>
    );
}
