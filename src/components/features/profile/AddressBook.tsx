"use client";

import { useToast } from "@/components/ui/toast-context";
import { MapPin, Plus, Trash2, Edit2 } from "lucide-react";

const ADDRESSES = [
    {
        id: "addr_1",
        label: "Home",
        line1: "123 Maple Street, Apt 4B",
        line2: "New York, NY 10001",
        isDefault: true
    },
    {
        id: "addr_2",
        label: "Office",
        line1: "456 Corporate Blvd, Suite 200",
        line2: "New York, NY 10010",
        isDefault: false
    }
];

export function AddressBook() {
    const { toast } = useToast();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-slate-900">Saved Addresses</h2>
                <button
                    onClick={() => toast("Adding new address...", "info")}
                    className="flex items-center gap-2 text-primary font-bold hover:bg-orange-50 px-4 py-2 rounded-xl transition-colors"
                >
                    <Plus size={18} /> Add New
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ADDRESSES.map((addr) => (
                    <div key={addr.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <MapPin size={18} className="text-primary" />
                                <span className="font-bold text-slate-900">{addr.label}</span>
                                {addr.isDefault && (
                                    <span className="bg-primary/10 text-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded-md">Default</span>
                                )}
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm mb-1">{addr.line1}</p>
                        <p className="text-gray-500 text-sm">{addr.line2}</p>

                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => toast("Editing address...", "info")}
                                className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-slate-900"
                            >
                                <Edit2 size={14} />
                            </button>
                            {!addr.isDefault && (
                                <button
                                    onClick={() => toast("Address removed", "info")}
                                    className="p-2 bg-red-50 hover:bg-red-100 rounded-lg text-red-500"
                                >
                                    <Trash2 size={14} />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
