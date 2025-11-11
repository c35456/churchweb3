"use client";

import React, { useState } from "react";
import ContactForm from "./ContactForm";

type ContactEmailButtonProps = {
    email: string;
    className?: string;
};

export default function ContactEmailButton({ email, className = "" }: ContactEmailButtonProps) {
    const [isContactFormOpen, setIsContactFormOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsContactFormOpen(true)}
                className={`text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors ${className}`}
            >
                Send Us A Message
            </button>
            
            <ContactForm
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
                recipientEmail={email}
            />
        </>
    );
}

