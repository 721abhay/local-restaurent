"use client";

import { Quote, Star } from "lucide-react";

export function Testimonial() {
    return (
        <section className="bg-white py-20 pb-32 text-center">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="flex justify-center mb-8 text-primary/20">
                    <Quote size={64} className="transform rotate-180" />
                </div>

                <blockquote className="text-2xl md:text-3xl font-serif font-medium text-secondary italic mb-10 leading-relaxed">
                    &quot;The most exquisite dining experience I&apos;ve had in years. Every dish tells a story, and the service is nothing short of world-class. A true gem in the heart of the city.&quot;
                </blockquote>

                <div className="flex flex-col items-center">
                    <div className="flex gap-1 text-[#D4AF37] mb-4">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                        ))}
                    </div>
                    <h4 className="font-bold text-secondary uppercase tracking-widest text-sm mb-1">Eleanor Vance</h4>
                    <p className="text-muted text-xs uppercase tracking-widest">Food Critic, The Daily Gourmet</p>
                </div>
            </div>
        </section>
    );
}
