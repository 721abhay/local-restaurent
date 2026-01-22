"use client";

import { useToast } from "@/components/ui/toast-context";
import { MoveRight, Package, RefreshCw, CheckCircle, Clock, XCircle } from "lucide-react";

const ORDERS = [
    {
        id: "ORD-7782",
        date: "Oct 24, 2023",
        items: ["Truffle Arancini", "Braised Wagyu Short Ribs", "Tiramisu"],
        total: 82.50,
        status: "Delivered",
        statusColor: "text-green-600 bg-green-50"
    },
    {
        id: "ORD-7781",
        date: "Oct 18, 2023",
        items: ["Garden Harvest Risotto", "Pan Seared Sea Bass"],
        total: 72.00,
        status: "Delivered",
        statusColor: "text-green-600 bg-green-50"
    },
    {
        id: "ORD-7540",
        date: "Sep 30, 2023",
        items: ["Estate Charcuterie Board"],
        total: 55.00,
        status: "Cancelled",
        statusColor: "text-red-500 bg-red-50"
    }
];

export function OrderHistoryList() {
    const { toast } = useToast();

    const handleReorder = (orderId: string) => {
        toast(`Order ${orderId} added to cart!`, "success");
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Recent Orders</h2>

            <div className="space-y-4">
                {ORDERS.map((order) => (
                    <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-slate-900">
                                    <Package size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 text-lg">Order #{order.id}</h3>
                                    <p className="text-sm text-gray-500">{order.date}</p>
                                </div>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide w-fit ${order.statusColor} flex items-center gap-2`}>
                                {order.status === "Delivered" && <CheckCircle size={14} />}
                                {order.status === "Cancelled" && <XCircle size={14} />}
                                {order.status}
                            </div>
                        </div>

                        <div className="border-t border-b border-gray-50 py-4 mb-6">
                            <p className="text-sm text-gray-600 mb-2">
                                <span className="font-bold text-slate-900">Items:</span> {order.items.join(", ")}
                            </p>
                            <p className="text-sm font-bold text-slate-900">
                                Total: <span className="text-primary">${order.total.toFixed(2)}</span>
                            </p>
                        </div>

                        <div className="flex justify-end gap-4">
                            <button
                                className="px-6 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-gray-50 border border-gray-200 transition-colors"
                                onClick={() => toast(`Opening details for ${order.id}`, "info")}
                            >
                                View Receipt
                            </button>
                            <button
                                onClick={() => handleReorder(order.id)}
                                className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors flex items-center gap-2"
                            >
                                <RefreshCw size={14} /> Reorder
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
