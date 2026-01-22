import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const FAQS = [
    {
        question: "Do you have parking available?",
        answer: "Yes, we offer complimentary valet parking for all our dinner guests. There is also a public parking garage located just one block east of the restaurant."
    },
    {
        question: "Are you allergy-friendly?",
        answer: "Absolutely. Our kitchen is trained to handle various dietary restrictions including gluten-free, dairy-free, and nut allergies. Please inform your server or mention it when booking."
    },
    {
        question: "Do you accept walk-ins?",
        answer: "We do specialized table holding for walk-ins, but we highly recommend making a reservation, especially on weekends, to guarantee seating."
    },
    {
        question: "Is there a dress code?",
        answer: "Our dress code is smart casual. We ask guests to refrain from wearing gym attire, beachwear, or flip-flops."
    },
    {
        question: "Do you host private events?",
        answer: "Yes! We have three private dining rooms available for parties of 10 to 50 guests. Please contact our events team at events@premiumkitchen.com for more details."
    }
];

export const FAQSection = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="py-12"
        >
            <div className="text-center mb-10">
                <h2 className="text-3xl font-serif font-medium text-slate-900">Frequently Asked Questions</h2>
                <p className="text-slate-600 mt-2">Common questions about our service and policies</p>
            </div>

            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                <Accordion type="single" collapsible className="w-full">
                    {FAQS.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b-slate-100">
                            <AccordionTrigger className="text-slate-900 font-medium hover:text-amber-700 hover:no-underline text-left">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </motion.div>
    );
};
