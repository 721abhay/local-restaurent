"use client";

import Image from "next/image";

import { useToast } from "@/components/ui/toast-context";

const OFFERS = [
    {
        id: 1,
        title: "Free Hand-Crafted Soda",
        description: "Redeem with any entree purchase this week. Valid until Sunday.",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2574&auto=format&fit=crop",
        tag: "Member Special",
        tagColor: "bg-[#FFF8F0] text-primary"
    },
    {
        id: 2,
        title: "2x Points on Pizza Night",
        description: "Join us every Tuesday for double points on all wood-fired pizzas.",
        image: "https://images.unsplash.com/photo-1593560708920-63830536de89?q=80&w=2670&auto=format&fit=crop",
        tag: "Double Points",
        tagColor: "bg-[#FFF8F0] text-primary"
    }
];

export function OffersGrid() {
    const { toast } = useToast();

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Exclusive Offers</h2>
                <button
                    onClick={() => toast("Loading all offers...", "info")}
                    className="text-sm font-bold text-primary hover:underline"
                >
                    View All
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {OFFERS.map(offer => (
                    <div key={offer.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="relative h-48">
                            <Image src={offer.image} alt={offer.title} fill className="object-cover" />
                        </div>
                        <div className="p-8">
                            <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest mb-4 ${offer.tagColor}`}>
                                {offer.tag}
                            </span>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{offer.title}</h3>
                            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                                {offer.description}
                            </p>
                            <button
                                onClick={() => {
                                    if (offer.id === 1) toast("Offer claimed! Code: SODA123", "success");
                                    else toast("Redirecting to event details...", "info");
                                }}
                                className="w-full bg-gray-50 hover:bg-slate-900 hover:text-white text-slate-900 font-bold py-3 rounded-xl transition-all"
                            >
                                {offer.id === 1 ? "Claim Offer" : "Learn More"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
