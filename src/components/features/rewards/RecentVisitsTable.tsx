"use client";

const HISTORY = [
    { id: 1, date: "Oct 24, 2023", location: "Downtown Bistro", total: 42.50, points: 85 },
    { id: 2, date: "Oct 18, 2023", location: "Westside Grill", total: 28.00, points: 56 },
    { id: 3, date: "Oct 12, 2023", location: "Downtown Bistro", total: 64.20, points: 128 },
];

export function RecentVisitsTable() {
    return (
        <div className="mt-12 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 pb-4">
                <h2 className="text-2xl font-bold text-slate-900">Recent Visits</h2>
            </div>

            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Date</th>
                            <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Location</th>
                            <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Order Total</th>
                            <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Points</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {HISTORY.map(row => (
                            <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-8 py-6 text-sm font-bold text-slate-900">{row.date}</td>
                                <td className="px-8 py-6 text-sm text-gray-500">{row.location}</td>
                                <td className="px-8 py-6 text-sm font-bold text-slate-900">${row.total.toFixed(2)}</td>
                                <td className="px-8 py-6 text-sm font-bold text-primary text-right">+{row.points}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
