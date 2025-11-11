"use client";

import React from "react";
import { X, Mail, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ContactFormProps = {
    isOpen: boolean;
    onClose: () => void;
    formUrl?: string;
};

export default function ContactForm({ isOpen, onClose, formUrl }: ContactFormProps) {
    const handleOpenForm = () => {
        if (formUrl) {
            // Open Church Center form in a new window
            window.open(formUrl, '_blank', 'noopener,noreferrer');
            // Close our modal
            onClose();
        }
    };

    // If no form URL provided, show a message
    if (!formUrl) {
        return (
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
                            aria-hidden="true"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
                            onClick={(e) => e.target === e.currentTarget && onClose()}
                        >
                            <div className="relative w-full max-w-2xl rounded-2xl border-2 border-primary/30 bg-card shadow-2xl p-8">
                                <div className="text-center">
                                    <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                                    <h2 className="text-2xl font-bold text-foreground font-cinzel mb-2">Contact Form</h2>
                                    <p className="text-muted-foreground mb-4">
                                        Please configure the contact form URL in site settings.
                                    </p>
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        );
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
                        aria-hidden="true"
                    />
                    
                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
                        onClick={(e) => e.target === e.currentTarget && onClose()}
                    >
                        <div className="relative w-full max-w-2xl rounded-2xl border-2 border-primary/30 bg-card shadow-2xl overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-border p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <Mail className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-foreground font-cinzel">Send Us A Message</h2>
                                        <p className="text-sm text-muted-foreground">We'd love to hear from you</p>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                                    aria-label="Close form"
                                >
                                    <X className="w-5 h-5 text-muted-foreground" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-8 text-center">
                                <div className="mb-6">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                        <Mail className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-foreground mb-2 font-cinzel">Ready to Connect?</h3>
                                    <p className="text-muted-foreground mb-6">
                                        Click the button below to open our contact form in a new window. You can fill it out at your own pace, and we'll get back to you soon!
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <button
                                        onClick={handleOpenForm}
                                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary via-secondary to-primary text-white font-bold rounded-lg px-8 py-4 shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/40 active:scale-95"
                                    >
                                        <span>Open Contact Form</span>
                                        <ExternalLink className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={onClose}
                                        className="px-8 py-4 border-2 border-primary/30 rounded-lg bg-background text-foreground hover:bg-muted transition-colors font-medium"
                                    >
                                        Cancel
                                    </button>
                                </div>

                                <p className="text-xs text-muted-foreground mt-6">
                                    This form is powered by Planning Center. Your information will be securely submitted.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
