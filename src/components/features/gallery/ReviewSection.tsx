"use client";

import Image from "next/image";
import { Star, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const REVIEWS = [
    {
        id: 1,
        author: "Eleanor Maxwell",
        time: "3 hours ago",
        verified: true,
        rating: 5,
        content: "An absolutely divine experience. The ambiance at night is unparalleled, and that truffle pasta special was the highlight of our month. The staff was attentive without being overbearing.",
        images: [
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?q=80&w=2574&auto=format&fit=crop"
        ],
        response: {
            author: "The Golden Bistro",
            time: "1 hour ago",
            content: "Thank you for your kind words, Eleanor! We're so glad you enjoyed the truffle pasta. It's a team favorite as well. Looking forward to your next visit!"
        }
    },
    {
        id: 2,
        author: "Julian West",
        time: "Yesterday",
        verified: true,
        rating: 4,
        content: "The craft cocktail selection is incredible. We spent the whole evening in the lounge. Only reason it’s 4 stars is that the appetizers took a bit longer than expected, but the quality made up for it.",
        images: [],
        response: null
    }
];

export function ReviewSection() {
    return (
        <div>
            <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900">Guest Reviews</h2>
                <div className="flex gap-4">
                    <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100 text-xs font-bold text-gray-500">
                        <span>Sort by:</span>
                        <select className="bg-transparent outline-none text-slate-900">
                            <option>Most Recent</option>
                            <option>Highest Rated</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Summary Card */}
                <div className="lg:col-span-4 h-fit sticky top-24">
                    <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center shadow-lg shadow-gray-100/50">
                        <h3 className="text-6xl font-extrabold text-slate-900 mb-2">4.8</h3>
                        <div className="flex justify-center gap-1 text-primary mb-2">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" />)}
                        </div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-8">Based on 1,249 reviews</p>

                        {/* Progress Bars */}
                        <div className="space-y-3 mb-8">
                            {[
                                { star: 5, pct: "65%" },
                                { star: 4, pct: "10%" },
                                { star: 3, pct: "2%" },
                                { star: 2, pct: "1%" },
                                { star: 1, pct: "1%" },
                            ].map((row) => (
                                <div key={row.star} className="flex items-center gap-3 text-xs font-bold text-slate-700">
                                    <span>{row.star}</span>
                                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{ width: row.pct }} />
                                    </div>
                                    <span className="w-6 text-right text-gray-400">{row.pct}</span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide">
                            <MessageSquare size={18} /> Submit Review
                        </button>
                    </div>
                </div>

                {/* Review Feed */}
                <div className="lg:col-span-8 space-y-6">
                    {REVIEWS.map(review => (
                        <div key={review.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-orange-100 text-primary flex items-center justify-center font-bold text-lg">
                                        {review.author[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                                            {review.author}
                                            {review.verified && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Verified Guest</span>}
                                        </h4>
                                        <span className="text-gray-400 text-xs font-medium">{review.time}</span>
                                    </div>
                                </div>
                                <div className="flex gap-1 text-primary">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-200" : ""} />
                                    ))}
                                </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-6">
                                {review.content}
                            </p>

                            {review.images.length > 0 && (
                                <div className="flex gap-4 mb-8">
                                    {review.images.map((img, idx) => (
                                        <div key={idx} className="relative w-24 h-24 rounded-2xl overflow-hidden border border-gray-100">
                                            <Image src={img} alt="Review Image" fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {review.response && (
                                <div className="bg-[#FAF9F6] rounded-2xl p-6 border-l-4 border-primary">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                                            <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center text-white text-[8px]">↩</div>
                                            Response from {review.response.author}
                                        </span>
                                        <span className="text-gray-400 text-xs mx-1">•</span>
                                        <span className="text-gray-400 text-xs">{review.response.time}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        &quot;{review.response.content}&quot;
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}

                    <button className="w-full bg-[#F5F5F5] hover:bg-gray-200 text-slate-900 font-bold py-4 rounded-2xl transition-colors">
                        Load More Reviews
                    </button>
                </div>

            </div>
        </div>
    );
}
