import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

export const ContactForm = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
        >
            <h3 className="text-2xl font-serif font-medium text-slate-900 mb-6">Send us a Message</h3>
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
                        <Input
                            id="name"
                            placeholder="Your name"
                            className="bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            className="bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-slate-700">Subject</label>
                    <Input
                        id="subject"
                        placeholder="How can we help?"
                        className="bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">Message</label>
                    <Textarea
                        id="message"
                        placeholder="Write your message here..."
                        className="min-h-[150px] bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 resize-none"
                    />
                </div>

                <Button className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white px-8 h-12 rounded-full">
                    <span>Send Message</span>
                    <Send className="w-4 h-4 ml-2" />
                </Button>
            </form>
        </motion.div>
    );
};
