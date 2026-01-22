"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";

const images = [
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2581&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2565&auto=format&fit=crop"
];

export function VisualDelights() {
    return (
        <section className="bg-white pb-24">
            <div className="container mx-auto px-4 md:px-6 mb-8 flex items-center justify-between">
                <div>
                    <h3 className="text-2xl font-serif font-bold text-secondary">Visual Delights</h3>
                    <p className="text-muted text-sm mt-1">Follow our journey @theelegantplate</p>
                </div>
                <Link href="#" className="flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:text-primary-hover">
                    <Instagram size={16} /> Follow Us
                </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((src, index) => (
                    <div key={index} className="aspect-square relative group overflow-hidden bg-gray-100">
                        <Image
                            src={src}
                            alt="Gallery Image"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Instagram className="text-white" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
