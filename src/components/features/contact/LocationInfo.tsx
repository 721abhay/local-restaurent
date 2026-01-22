import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export const LocationInfo = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-8"
        >
            {/* Locations */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-2xl font-serif font-medium text-slate-900 mb-6">Visit Us</h3>
                <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-amber-700" />
                        </div>
                        <div>
                            <h4 className="font-medium text-slate-900">Main Location</h4>
                            <p className="text-slate-600 mt-1">123 Culinary Avenue, Food District, NY 10012</p>
                            <a href="#" className="flex items-center text-sm text-amber-600 mt-2 hover:underline">
                                Get Directions <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                            <Phone className="w-5 h-5 text-amber-700" />
                        </div>
                        <div>
                            <h4 className="font-medium text-slate-900">Contact</h4>
                            <p className="text-slate-600 mt-1">+1 (212) 555-0123</p>
                            <p className="text-slate-600">reservations@premiumkitchen.com</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-slate-900 p-8 rounded-2xl text-white">
                <div className="flex items-center space-x-3 mb-6">
                    <Clock className="w-6 h-6 text-amber-400" />
                    <h3 className="text-2xl font-serif font-medium">Opening Hours</h3>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <span className="text-slate-300">Mon - Thu</span>
                        <span className="font-medium">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                        <span className="text-slate-300">Fri - Sat</span>
                        <span className="font-medium">11:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-slate-300">Sunday</span>
                        <span className="font-medium">10:00 AM - 9:00 PM</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
