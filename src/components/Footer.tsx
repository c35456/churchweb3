"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Building } from "lucide-react";
import { cn } from "@/lib/utils";
import ContactForm from "./ContactForm";

type FooterLink = {
    label: string;
    href: string;
};

type FooterProps = {
    settings?: {
        churchName?: string;
        churchOffice?: string;
        showChurchOffice?: boolean;
        meetingLocation?: string;
        showMeetingLocation?: boolean;
        phone?: string;
        email?: string;
        social?: {
            facebook?: string;
            showFacebook?: boolean;
            instagram?: string;
            showInstagram?: boolean;
            youtube?: string;
            showYouTube?: boolean;
        };
        footerNavigation?: FooterLink[];
        footerResources?: FooterLink[];
    };
    className?: string;
};

const year = new Date().getFullYear();

export default function Footer(props: FooterProps) {
    const { settings } = props;

    const churchName = settings?.churchName || "Your Church";
    const churchOffice = settings?.churchOffice;
    const showChurchOffice = settings?.showChurchOffice ?? true;
    const meetingLocation = settings?.meetingLocation;
    const showMeetingLocation = settings?.showMeetingLocation ?? true;
    const phone = settings?.phone || "(555) 123-4567";
    const email = settings?.email || "info@church.org";
    const socials = settings?.social || {};
    const [isContactFormOpen, setIsContactFormOpen] = useState(false);

    return (
        <footer
            className={cn(
                "mt-12 border-t border-primary/20 bg-gradient-to-br from-card via-primary/5 via-accent/2 to-secondary/3",
                "backdrop-blur-sm supports-[backdrop-filter]:bg-card/95",
                props.className
            )}
            role="contentinfo"
        >
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">About</h3>
                        <div className="space-y-3">
                            <p className="font-cinzel text-2xl font-bold text-foreground leading-tight">{churchName}</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                A gospel centered local church serving the Souderton, Harleysville, Telford, Indian Valley area.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Navigation</h3>
                        <ul className="space-y-2.5">
                            {settings?.footerNavigation && settings.footerNavigation.length > 0 ? (
                                settings.footerNavigation.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" 
                                            href={link.href}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                // Default fallback links - Main site navigation (matches top nav)
                                <>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/">
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/beliefs">
                                            Beliefs
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/sermons">
                                            Sermons
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/leadership">
                                            Leadership
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/how-to-connect">
                                            How to Connect
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/visit">
                                            Plan a Visit
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Resources</h3>
                        <ul className="space-y-2.5">
                            {settings?.footerResources && settings.footerResources.length > 0 ? (
                                settings.footerResources.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" 
                                            href={link.href}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                // Default fallback links - Additional resources (external links and policies)
                                <>
                                    <li>
                                        <Link 
                                            className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" 
                                            href="https://gcchurchpa.churchcenter.com/giving"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Give
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                            className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" 
                                            href="https://gcchurchpa.churchcenter.com/calendar?view=list"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Calendar
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                            className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" 
                                            href="https://gcchurchpa.churchcenter.com/home"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Church Center
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-sm text-secondary transition-all duration-200 hover:text-primary hover:underline hover:underline-offset-4" href="/privacy">
                                            Privacy Policy
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Contact</h3>
                        <div className="space-y-4">
                            {/* Office Address */}
                            {showChurchOffice && churchOffice && (
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors hover:bg-primary/15">
                                        <Building className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Office</div>
                                        <address className="text-sm text-foreground not-italic leading-relaxed">
                                            {churchOffice.split('\n').map((line, index) => (
                                                <span key={index}>
                                                    {line}
                                                    {index < churchOffice.split('\n').length - 1 && <br />}
                                                </span>
                                            ))}
                                        </address>
                                    </div>
                                </div>
                            )}

                            {/* Meeting Location */}
                            {showMeetingLocation && meetingLocation && (
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center transition-colors hover:bg-secondary/15">
                                        <MapPin className="w-4 h-4 text-secondary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Meeting Location</div>
                                        <address className="text-sm text-foreground not-italic leading-relaxed">
                                            {meetingLocation.split('\n').map((line, index) => (
                                                <span key={index}>
                                                    {line}
                                                    {index < meetingLocation.split('\n').length - 1 && <br />}
                                                </span>
                                            ))}
                                        </address>
                                    </div>
                                </div>
                            )}

                            {/* Phone */}
                            <div className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors hover:bg-primary/15">
                                    <Phone className="w-4 h-4 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <Link 
                                        href={`tel:${phone}`}
                                        className="text-sm text-foreground font-medium hover:text-primary transition-colors"
                                    >
                                        {phone}
                                    </Link>
                                </div>
                            </div>

                            {/* Email - Send Message Button */}
                            <div className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center transition-colors hover:bg-secondary/15">
                                    <Mail className="w-4 h-4 text-secondary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <button
                                        onClick={() => setIsContactFormOpen(true)}
                                        className="text-sm text-foreground font-medium hover:text-primary transition-colors underline underline-offset-4 cursor-pointer"
                                    >
                                        Send Us A Message
                                    </button>
                                </div>
                            </div>

                            {/* Social Media */}
                            {((socials.showFacebook ?? true) && socials.facebook) || ((socials.showInstagram ?? true) && socials.instagram) || ((socials.showYouTube ?? true) && socials.youtube) ? (
                                <div className="pt-2">
                                    <div className="flex items-center gap-3">
                                        {(socials.showFacebook ?? true) && socials.facebook && (
                                            <FooterSocialIcon href={socials.facebook} label="Facebook">
                                                <Facebook className="h-5 w-5" />
                                            </FooterSocialIcon>
                                        )}
                                        {(socials.showInstagram ?? true) && socials.instagram && (
                                            <FooterSocialIcon href={socials.instagram} label="Instagram">
                                                <Instagram className="h-5 w-5" />
                                            </FooterSocialIcon>
                                        )}
                                        {(socials.showYouTube ?? true) && socials.youtube && (
                                            <FooterSocialIcon href={socials.youtube} label="YouTube">
                                                <Youtube className="h-5 w-5" />
                                            </FooterSocialIcon>
                                        )}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-border/50 pt-8">
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <p className="text-sm text-muted-foreground">
                            &copy; {year} {churchName}. All rights reserved.
                        </p>
                        <p className="text-xs text-muted-foreground/80">Made with care for the local church.</p>
                    </div>
                </div>
            </div>
            
            {/* Contact Form Modal */}
            <ContactForm
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
                recipientEmail={email}
            />
        </footer>
    );
}

type FooterSocialIconProps = {
    href: string;
    label: string;
    children: React.ReactNode;
};

function FooterSocialIcon({ href, label, children }: FooterSocialIconProps) {
    return (
        <Link
            href={href}
            aria-label={label}
            className={cn(
                "group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg",
                "border border-primary/20 bg-card/50 backdrop-blur-sm text-foreground transition-all duration-300",
                "hover:text-foreground hover:bg-primary/10 hover:border-primary/40 hover:scale-105",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            )}
            target="_blank"
            rel="noopener noreferrer"
        >
            {/* Subtle shimmer effect */}
            <span className="pointer-events-none absolute inset-0 scale-0 rounded-lg bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 group-hover:animate-shimmer" />
            <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">{children}</span>
        </Link>
    );
}
