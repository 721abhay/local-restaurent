import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary text-white border-t border-white/5 relative">

            {/* Newsletter CTA Section */}
            <div className="bg-primary py-16">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-3xl font-serif font-bold text-white mb-2">Join the Inner Circle</h3>
                        <p className="text-white/80 max-w-md">
                            Be the first to know about seasonal menu launches, exclusive tasting events, and private kitchen tours.
                        </p>
                    </div>
                    <div className="flex w-full md:w-auto gap-2 bg-white p-1 rounded-full pl-5">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-transparent text-secondary w-full md:w-64 outline-none placeholder:text-gray-400"
                        />
                        <button className="bg-secondary text-white px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-black transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>

            <div className="pt-20 pb-10">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                        {/* Brand */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-serif font-bold text-white">THE ELEGANT PLATE</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Crafting extraordinary dining experiences through culinary innovation and deep respect for our local heritage since 1998.
                            </p>
                            <div className="flex gap-4">
                                <SocialLink href="#" icon={<Instagram size={20} />} />
                                <SocialLink href="#" icon={<Facebook size={20} />} />
                                <SocialLink href="#" icon={<Twitter size={20} />} />
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6 text-primary">Quick Links</h4>
                            <ul className="space-y-4 text-muted-foreground">
                                <li><Link href="/menu" className="hover:text-white transition-colors">Our Menu</Link></li>
                                <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                                <li><Link href="/reservations" className="hover:text-white transition-colors">Reservations</Link></li>
                                <li><Link href="/gift-cards" className="hover:text-white transition-colors">Gift Cards</Link></li>
                                <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6 text-primary">Contact</h4>
                            <ul className="space-y-4 text-muted-foreground">
                                <li className="flex items-start gap-3">
                                    <MapPin className="shrink-0 mt-1" size={18} />
                                    <span>123 Gourmet Lane,<br />Culinary Arts District</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone size={18} />
                                    <span>+1 (555) 123-4567</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail size={18} />
                                    <span>hello@elegantplate.com</span>
                                </li>
                            </ul>
                        </div>

                        {/* Remove Old Newsletter & Add Hours */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6 text-primary">Opening Hours</h4>
                            <ul className="space-y-2 text-muted-foreground text-sm">
                                <li className="flex justify-between">
                                    <span>Mon - Fri</span>
                                    <span>11:00 AM - 10:00 PM</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>Sat - Sun</span>
                                    <span>10:00 AM - 11:00 PM</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                        <p>&copy; {new Date().getFullYear()} The Elegant Plate Restaurant Group. All rights reserved.</p>
                        <div className="flex gap-8">
                            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
        >
            {icon}
        </Link>
    );
}
