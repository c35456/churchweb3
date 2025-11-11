"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, MapPin, Phone, Building, Mail, ArrowRight } from "lucide-react";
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
    const socials = settings?.social || {};
    const [isContactFormOpen, setIsContactFormOpen] = useState(false);

    return (
        <footer
            className={cn(
                "mt-20 border-t-2 border-primary/20 bg-gradient-to-b from-card via-primary/5 to-card/50",
                "backdrop-blur-sm",
                props.className
            )}
            role="contentinfo"
        >
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-10">
                    {/* About */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">About</h3>
                        <p className="font-cinzel text-2xl font-bold text-foreground leading-tight mb-3">{churchName}</p>
                        <p className="text-base text-muted-foreground leading-relaxed">
                            A gospel centered local church serving the Souderton, Harleysville, Telford, Indian Valley area.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Navigation</h3>
                        <ul className="space-y-2.5">
                            {settings?.footerNavigation && settings.footerNavigation.length > 0 ? (
                                settings.footerNavigation.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" 
                                            href={link.href}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                <>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/">
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/beliefs">
                                            Beliefs
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/sermons">
                                            Sermons
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/leadership">
                                            Leadership
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/how-to-connect">
                                            How to Connect
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/visit">
                                            Plan a Visit
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Resources</h3>
                        <ul className="space-y-2.5">
                            {settings?.footerResources && settings.footerResources.length > 0 ? (
                                settings.footerResources.map((link, index) => (
                                    <li key={index}>
                                        <Link 
                                            className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" 
                                            href={link.href}
                                            target={link.href.startsWith('http') ? '_blank' : undefined}
                                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                <>
                                    <li>
                                        <Link 
                                            className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" 
                                            href="https://gcchurchpa.churchcenter.com/giving"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Give
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                            className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" 
                                            href="https://gcchurchpa.churchcenter.com/calendar?view=list"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Calendar
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                            className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" 
                                            href="https://gcchurchpa.churchcenter.com/home"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Church Center
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="text-base font-semibold text-foreground transition-all duration-200 hover:text-primary hover:translate-x-1 inline-block" href="/privacy">
                                            Privacy Policy
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Contact</h3>
                        <div className="space-y-3">
                            {/* Office Address */}
                            {showChurchOffice && churchOffice && (
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 flex items-center justify-center">
                                        <Building className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Office</div>
                                        <address className="text-sm font-medium text-foreground not-italic leading-relaxed">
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
                                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-secondary/20 to-secondary/10 border border-secondary/30 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-secondary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Meeting</div>
                                        <address className="text-sm font-medium text-foreground not-italic leading-relaxed">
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
                            <Link 
                                href={`tel:${phone}`}
                                className="flex items-center gap-3 group p-3 rounded-lg bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 hover:bg-gradient-to-r hover:from-primary/10 hover:to-primary/20 transition-all duration-200"
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Phone className="w-5 h-5 text-primary" />
                                </div>
                                <span className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                                    {phone}
                                </span>
                            </Link>

                            {/* Contact Button */}
                            <button
                                onClick={() => setIsContactFormOpen(true)}
                                className="w-full group relative inline-flex items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-primary via-secondary to-primary text-white font-bold rounded-lg px-6 py-3.5 shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/40 active:scale-95"
                            >
                                <Mail className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                                <span>Send Us A Message</span>
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                            </button>

                            {/* Social Media */}
                            {((socials.showFacebook ?? true) && socials.facebook) || ((socials.showInstagram ?? true) && socials.instagram) || ((socials.showYouTube ?? true) && socials.youtube) ? (
                                <div className="pt-2 flex items-center gap-3">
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
                            ) : null}
                        </div>
                    </div>
                </div>

                {/* Copyright Bar */}
                <div className="pt-6 border-t-2 border-primary/20">
                    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-center">
                        <p className="text-sm font-semibold text-muted-foreground">
                            &copy; {year} {churchName}. All rights reserved.
                        </p>
                        <p className="text-xs text-muted-foreground/80 font-medium">Made with care for the local church.</p>
                    </div>
                </div>
            </div>
            
            {/* Contact Form Modal */}
            <ContactForm
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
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
                "group relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg",
                "border-2 border-primary/20 bg-gradient-to-br from-card/80 to-card/50 text-foreground transition-all duration-300",
                "hover:text-white hover:bg-gradient-to-br hover:from-primary hover:to-secondary hover:border-primary/40 hover:scale-110 hover:shadow-lg hover:shadow-primary/30",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            )}
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">{children}</span>
        </Link>
    );
}
