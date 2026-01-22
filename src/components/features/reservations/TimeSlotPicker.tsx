"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const LUNCH_SLOTS = ["11:30 AM", "12:15 PM", "01:00 PM", "01:45 PM"];
const DINNER_SLOTS = ["06:00 PM", "06:45 PM", "07:30 PM", "08:15 PM", "09:00 PM", "09:45 PM"];

export function TimeSlotPicker() {
    const [selectedTime, setSelectedTime] = useState<string>("06:45 PM");

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
                <Clock className="text-slate-900" />
                <h3 className="text-xl font-bold text-slate-900">Available Time Slots</h3>
            </div>

            <div className="space-y-8">
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Lunch Service</h4>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {LUNCH_SLOTS.map(time => (
                            <TimeButton
                                key={time}
                                time={time}
                                isSelected={selectedTime === time}
                                onClick={() => setSelectedTime(time)}
                                disabled={time === "01:00 PM"} // Mock disabled state
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Dinner Service</h4>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {DINNER_SLOTS.map(time => (
                            <TimeButton
                                key={time}
                                time={time}
                                isSelected={selectedTime === time}
                                onClick={() => setSelectedTime(time)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function TimeButton({ time, isSelected, onClick, disabled }: { time: string, isSelected: boolean, onClick: () => void, disabled?: boolean }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "py-3 rounded-full text-xs font-bold transition-all border",
                isSelected
                    ? "border-primary text-primary bg-white shadow-[0_0_0_2px_rgba(234,88,12,0.2)]"
                    : "border-transparent bg-gray-50 text-slate-700 hover:bg-gray-100",
                disabled && "opacity-50 cursor-not-allowed bg-gray-100/50"
            )}
        >
            {time}
        </button>
    );
}
