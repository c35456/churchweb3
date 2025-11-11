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
        contactFormUrl?: string;
        sermonsUrl?: string;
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
                "relative mt-20 overflow-hidden",
                "border-t-2 border-primary/20",
                "bg-gradient-to-b from-card via-primary/5 via-[hsl(var(--gold-accent))]/3 to-card/50",
                "backdrop-blur-md",
                "before:absolute before:inset-0 before:bg-gradient-to-r before:from-primary/5 before:via-transparent before:to-secondary/5 before:opacity-50",
                props.className
            )}
            role="contentinfo"
        >
            {/* Decorative top border with gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[hsl(var(--gold-accent))]/40 to-transparent"></div>
            
            <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                {/* Main Footer Content - Professional Offset Layout */}
                <div className="grid grid-cols-1 gap-y-20 sm:grid-cols-2 lg:grid-cols-4 mb-20">
                    {/* About Section - Enhanced with decorative elements */}
                    <div className="relative lg:pr-10 group">
                        {/* Decorative left border */}
                        <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        
                        {/* Section header with icon */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-gradient-to-b from-primary via-[hsl(var(--gold-accent))] to-secondary rounded-full"></div>
                            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary/80">About</h3>
                        </div>
                        
                        <h4 className="font-cinzel text-3xl font-bold text-foreground leading-tight mb-5 bg-gradient-to-r from-foreground via-foreground to-[hsl(var(--gold-accent))] bg-clip-text">
                            {churchName}
                        </h4>
                        <p className="text-base text-muted-foreground leading-relaxed relative pl-4 border-l-2 border-primary/20">
                            A gospel centered local church serving the Souderton, Harleysville, Telford, Indian Valley area.
                        </p>
                    </div>

                    {/* Navigation Section - Enhanced with modern styling */}
                    <div className="relative lg:px-8 lg:border-l lg:border-r border-primary/10 group">
                        {/* Decorative borders */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        
                        {/* Section header */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-gradient-to-b from-primary via-[hsl(var(--gold-accent))] to-secondary rounded-full"></div>
                            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary/80">Navigation</h3>
                        </div>
                        
                        <nav>
                            <ul className="space-y-3">
                                {settings?.footerNavigation && settings.footerNavigation.length > 0 ? (
                                    settings.footerNavigation.map((link, index) => (
                                        <li key={index}>
                                            <Link 
                                                className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                href={link.href}
                                            >
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">{link.label}</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                    ))
                                ) : (
                                    <>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Home</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/beliefs">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Beliefs</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            {settings?.sermonsUrl ? (
                                                <a 
                                                    href={settings.sermonsUrl} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2"
                                                >
                                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                    <span className="relative z-10">Sermons</span>
                                                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                                </a>
                                            ) : (
                                                <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/sermons">
                                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                    <span className="relative z-10">Sermons</span>
                                                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                                </Link>
                                            )}
                                        </li>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/leadership">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Leadership</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/how-to-connect">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">How to Connect</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/visit">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Plan a Visit</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </nav>
                    </div>

                    {/* Resources Section - Enhanced */}
                    <div className="relative lg:px-8 lg:border-l lg:border-r border-primary/10 group">
                        {/* Decorative borders */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        
                        {/* Section header */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-gradient-to-b from-primary via-[hsl(var(--gold-accent))] to-secondary rounded-full"></div>
                            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary/80">Resources</h3>
                        </div>
                        <nav>
                            <ul className="space-y-3">
                                {settings?.footerResources && settings.footerResources.length > 0 ? (
                                    <>
                                        {settings.footerResources.map((link, index) => {
                                            // Skip Church Center from the list - we'll add it after Calendar
                                            if (link.label === 'Church Center' || link.href.includes('churchcenter.com/home')) {
                                                return null;
                                            }
                                            const isCalendar = link.label === 'Calendar' || link.href.includes('calendar');
                                            return (
                                                <React.Fragment key={index}>
                                                    <li>
                                                        <Link 
                                                            className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                            href={link.href}
                                                            target={link.href.startsWith('http') ? '_blank' : undefined}
                                                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                        >
                                                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                            <span className="relative z-10">{link.label}</span>
                                                            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                                        </Link>
                                                    </li>
                                                    {/* Insert Church Center right after Calendar */}
                                                    {isCalendar && (
                                                        <li>
                                                            <Link 
                                                                className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                                href="https://gcchurchpa.churchcenter.com/home"
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                                <span className="relative z-10">Church Center</span>
                                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                                            </Link>
                                                        </li>
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <Link 
                                                className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                href="https://gcchurchpa.churchcenter.com/giving"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Give</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link 
                                                className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                href="https://gcchurchpa.churchcenter.com/calendar?view=list"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Calendar</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link 
                                                className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" 
                                                href="https://gcchurchpa.churchcenter.com/home"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Church Center</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className="group/link relative flex items-center gap-3 text-lg font-semibold text-foreground transition-all duration-300 hover:text-primary pl-4 py-2 -ml-4 rounded-lg hover:bg-primary/5 hover:translate-x-2" href="/privacy">
                                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-primary to-[hsl(var(--gold-accent))] rounded-r-full transition-all duration-300 group-hover/link:h-6 opacity-0 group-hover/link:opacity-100"></span>
                                                <span className="relative z-10">Privacy Policy</span>
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0 text-[hsl(var(--gold-accent))]" />
                                            </Link>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </nav>
                    </div>

                    {/* Contact Section - Enhanced */}
                    <div className="relative lg:pl-10 group">
                        {/* Decorative right border */}
                        <div className="absolute -right-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 via-[hsl(var(--gold-accent))]/20 to-transparent hidden lg:block transition-opacity duration-300 group-hover:opacity-100"></div>
                        
                        {/* Section header */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-gradient-to-b from-primary via-[hsl(var(--gold-accent))] to-secondary rounded-full"></div>
                            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary/80">Contact</h3>
                        </div>
                        
                        <div className="space-y-6">
                            {/* Phone */}
                            {phone && (
                                <Link 
                                    href={`tel:${phone}`}
                                    className="group/phone relative flex items-center gap-4 p-3 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:bg-gradient-to-br hover:from-primary/10 hover:to-[hsl(var(--gold-accent))]/10 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5"
                                >
                                    <div className="flex-shrink-0 relative">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[hsl(var(--gold-accent))] rounded-xl blur opacity-0 group-hover/phone:opacity-30 transition-opacity duration-300"></div>
                                        <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover/phone:scale-110 group-hover/phone:bg-gradient-to-br group-hover/phone:from-primary group-hover/phone:to-[hsl(var(--gold-accent))] transition-all duration-300">
                                            <Phone className="w-6 h-6 text-primary group-hover/phone:text-white transition-colors relative z-10" />
                                        </div>
                                    </div>
                                    <span className="text-lg font-semibold text-foreground group-hover/phone:text-primary transition-colors">{phone}</span>
                                </Link>
                            )}

                            {/* Office Address */}
                            {showChurchOffice && churchOffice && (
                                <div className="group/office p-3 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:bg-gradient-to-br hover:from-primary/10 hover:to-[hsl(var(--gold-accent))]/10 hover:shadow-lg hover:shadow-primary/10">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 relative">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-[hsl(var(--gold-accent))] rounded-xl blur opacity-0 group-hover/office:opacity-30 transition-opacity duration-300"></div>
                                            <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover/office:scale-110 group-hover/office:bg-gradient-to-br group-hover/office:from-primary group-hover/office:to-[hsl(var(--gold-accent))] transition-all duration-300">
                                                <Building className="w-6 h-6 text-primary group-hover/office:text-white transition-colors relative z-10" />
                                            </div>
                                        </div>
                                        <address className="text-base font-semibold text-foreground not-italic leading-relaxed pt-2 group-hover/office:text-primary transition-colors">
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
                                <div className="group/location p-3 rounded-xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:bg-gradient-to-br hover:from-secondary/10 hover:to-[hsl(var(--gold-accent))]/10 hover:shadow-lg hover:shadow-secondary/10">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 relative">
                                            <div className="absolute inset-0 bg-gradient-to-br from-secondary to-[hsl(var(--gold-accent))] rounded-xl blur opacity-0 group-hover/location:opacity-30 transition-opacity duration-300"></div>
                                            <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/10 border-2 border-secondary/30 flex items-center justify-center group-hover/location:scale-110 group-hover/location:bg-gradient-to-br group-hover/location:from-secondary group-hover/location:to-[hsl(var(--gold-accent))] transition-all duration-300">
                                                <MapPin className="w-6 h-6 text-secondary group-hover/location:text-white transition-colors relative z-10" />
                                            </div>
                                        </div>
                                        <address className="text-base font-semibold text-foreground not-italic leading-relaxed pt-2 group-hover/location:text-secondary transition-colors">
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

                            {/* Contact Button - Awesome & Big with Gold Accent */}
                            <div className="pt-2">
                                <button
                                    onClick={() => setIsContactFormOpen(true)}
                                    className="group w-full relative inline-flex items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary text-white text-xl font-bold rounded-xl px-8 py-5 shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[hsl(var(--gold-accent))]/40 active:scale-[0.98]"
                                >
                                    <Mail className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                                    <span>Send Us A Message</span>
                                    <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />
                                    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                </button>
                            </div>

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

                {/* Copyright Bar - Enhanced */}
                <div className="relative pt-12 border-t-2 border-primary/20">
                    {/* Decorative gradient line */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold-accent))]/40 to-transparent"></div>
                    
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-center">
                        <p className="text-base font-semibold text-muted-foreground">
                            &copy; {year} <span className="text-primary font-bold">{churchName}</span>. All rights reserved.
                        </p>
                        <p className="text-sm text-muted-foreground/80 font-medium flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-[hsl(var(--gold-accent))]"></span>
                            Made with care for the local church.
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Contact Form Modal */}
            <ContactForm
                isOpen={isContactFormOpen}
                onClose={() => setIsContactFormOpen(false)}
                formUrl={settings?.contactFormUrl}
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
                "group relative inline-flex h-12 w-12 items-center justify-center rounded-xl",
                "border-2 border-primary/30 bg-gradient-to-br from-card/80 to-card/50 text-foreground transition-all duration-300",
                "hover:text-white hover:bg-gradient-to-br hover:from-primary hover:to-secondary hover:border-primary/50 hover:scale-110 hover:shadow-lg hover:shadow-primary/30",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            )}
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">{children}</span>
        </Link>
    );
}
