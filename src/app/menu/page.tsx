import { MenuSidebar } from "@/components/features/menu/MenuSidebar";
import { MenuGrid } from "@/components/features/menu/MenuGrid";

export default function MenuPage() {
    return (
        <main className="min-h-screen bg-[#FAFAFA] pt-24 pb-20">

            {/* Header Area */}
            <div className="bg-white border-b border-gray-100 mb-12">
                <div className="container mx-auto px-4 py-8 flex items-center gap-4">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-serif font-bold italic">S</span>
                    </div>
                    <h1 className="text-2xl font-serif font-bold text-secondary">Savor & Seed</h1>

                    <div className="ml-auto hidden md:flex items-center gap-6 text-sm font-bold text-secondary uppercase tracking-widest">
                        <span className="text-primary border-b-2 border-primary pb-1">Menu</span>
                        <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Private Events</span>
                        <button className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full transition-colors">
                            Book a Table
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12">
                <MenuSidebar />
                <MenuGrid />
            </div>
        </main>
    );
}
