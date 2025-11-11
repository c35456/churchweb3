"use client";

import React, { useState } from "react";
import ContactForm from "./ContactForm";
import { Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ContactEmailButtonProps = {
    className?: string;
    formUrl?: string;
};

export default function ContactEmailButton({ className = "", formUrl }: ContactEmailButtonProps) {
    const [isContactFormOpen, setIsContactFormOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsContactFormOpen(true)}
                className={cn(
                    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden",
                    "bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary",
                    "text-white font-bold rounded-xl px-7 py-3.5 text-lg",
                    "shadow-xl shadow-primary/30 transition-all duration-300",
                    "hover:scale-110 hover:shadow-2xl hover:shadow-[hsl(var(--gold-accent))]/50",
                    "hover:-translate-y-1",
                    "active:scale-[0.98]",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2",
                    "before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0",
                    "before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]",
                    className
                )}
            >
                <Mail className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:scale-110" />
                <span className="relative z-10">Send Us A Message</span>
                <ArrowRight className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <ContactForm
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
                formUrl={formUrl}
            />
        </>
    );
}

