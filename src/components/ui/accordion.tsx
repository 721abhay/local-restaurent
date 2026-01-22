"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, HTMLMotionProps } from "framer-motion";

const AccordionContext = React.createContext<{
    activeItem: string | null;
    setActiveItem: (value: string | null) => void;
}>({
    activeItem: null,
    setActiveItem: () => { },
});

interface AccordionProps {
    children: React.ReactNode;
    type?: "single" | "multiple";
    collapsible?: boolean;
    className?: string;
}

export function Accordion({ children, className }: AccordionProps) {
    const [activeItem, setActiveItem] = React.useState<string | null>(null);

    return (
        <AccordionContext.Provider value={{ activeItem, setActiveItem }}>
            <div className={cn("space-y-1", className)}>{children}</div>
        </AccordionContext.Provider>
    );
}

interface AccordionItemProps {
    children: React.ReactNode;
    value: string;
    className?: string;
}

export function AccordionItem({ children, value, className }: AccordionItemProps) {
    return (
        <div className={cn("border-b", className)} data-value={value}>
            {React.Children.map(children, (child) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child as React.ReactElement<any>, { value });
                }
                return child;
            })}
        </div>
    );
}

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    value?: string;
}

export function AccordionTrigger({ children, className, value, ...props }: AccordionTriggerProps) {
    const { activeItem, setActiveItem } = React.useContext(AccordionContext);
    const isOpen = activeItem === value;

    const toggle = () => {
        if (isOpen) {
            setActiveItem(null);
        } else {
            setActiveItem(value || null);
        }
    };

    return (
        <button
            onClick={toggle}
            className={cn(
                "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
                className
            )}
            {...props}
            data-state={isOpen ? "open" : "closed"}
        >
            {children}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0 transition-transform duration-200"
            >
                <path d="m6 9 6 6 6-6" />
            </svg>
        </button>
    );
}

interface AccordionContentProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    value?: string;
}

export function AccordionContent({ children, className, value, ...props }: AccordionContentProps) {
    const { activeItem } = React.useContext(AccordionContext);
    const isOpen = activeItem === value;

    return (
        <AnimatePresence initial={false}>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={cn("overflow-hidden text-sm", className)}
                    {...props}
                >
                    <div className="pb-4 pt-0">{children}</div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
