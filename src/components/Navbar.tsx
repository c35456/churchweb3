"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavbarProps = {
    settings?: {
        churchName?: string;
        logo?: string;
        showChurchNameInNavbar?: boolean;
        sermonsUrl?: string;
    };
    className?: string;
};

// NAV_ITEMS will be built dynamically based on settings

function useTheme(): [string, () => void] {
    const [theme, setTheme] = React.useState<string>("system");

    React.useEffect(() => {
        try {
            const stored = window.localStorage.getItem("theme");
            const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
            const initial = stored || (prefersDark ? "dark" : "light");
            setTheme(initial);
            document.documentElement.classList.toggle("dark", initial === "dark");
        } catch {
            // no-op
        }
    }, []);

    const toggle = React.useCallback(() => {
        setTheme(prev => {
            const next = prev === "dark" ? "light" : "dark";
            try {
                window.localStorage.setItem("theme", next);
            } catch {
                // no-op
            }
            document.documentElement.classList.toggle("dark", next === "dark");
            return next;
        });
    }, []);

    return [theme, toggle];
}

export default function Navbar(props: NavbarProps) {
    const { settings } = props;
    const churchName = settings?.churchName || "Your Church";
    const logo = settings?.logo;
    const showChurchNameInNavbar = settings?.showChurchNameInNavbar ?? false;
    const sermonsUrl = settings?.sermonsUrl;

    // Build nav items - use external link for Sermons if sermonsUrl exists
    const navItems = [
        { label: "Home", href: "/", external: false },
        { label: "Beliefs", href: "/beliefs", external: false },
        { 
            label: "Sermons", 
            href: sermonsUrl || "/sermons",
            external: !!sermonsUrl
        },
        { label: "Leadership", href: "/leadership", external: false },
        { label: "How to Connect", href: "/how-to-connect", external: false },
    ];

    const [theme, toggleTheme] = useTheme();
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
        const onEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onEsc);
        return () => window.removeEventListener("keydown", onEsc);
    }, []);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50",
                "bg-white/80 backdrop-blur-xl border-b border-primary/5",
                "shadow-[0_1px_3px_rgba(0,0,0,0.05)]",
                "transition-all duration-300 ease-out",
                props.className
            )}
            role="banner"
        >
            <nav
                className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8"
                aria-label="Main"
            >
                <div className="flex min-w-0 items-center">
                    <Link 
                        href="/" 
                        className={cn(
                            "group inline-flex items-center transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]",
                            showChurchNameInNavbar && "gap-3"
                        )} 
                        aria-label={churchName}
                    >
                        <div className="relative h-12 w-32 sm:h-16 sm:w-40 overflow-hidden rounded-lg ring-1 ring-primary/10 transition-all duration-300 group-hover:ring-primary/30 group-hover:shadow-md">
                            {logo ? (
                                <Image
                                    src={logo}
                                    alt={churchName}
                                    width={160}
                                    height={64}
                                    className="h-12 w-32 sm:h-16 sm:w-40 object-contain transition-transform duration-300 group-hover:scale-105"
                                    priority
                                    unoptimized={logo.startsWith('/uploads/') || logo.startsWith('http://localhost:1337')}
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 text-primary">
                                    <span className="text-sm font-semibold">LC</span>
                                </div>
                            )}
                        </div>
                        {showChurchNameInNavbar && (
                            <span className="truncate text-lg font-semibold tracking-wide text-primary font-cinzel transition-colors duration-200 group-hover:text-secondary">
                                {churchName}
                            </span>
                        )}
                    </Link>
                </div>

                <div className="hidden items-center gap-1 md:flex">
                    {navItems.map(item => {
                        const LinkComponent = item.external ? 'a' : Link;
                        const linkProps = item.external 
                            ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
                            : { href: item.href };
                        
                        return (
                            <LinkComponent
                                key={item.href}
                                {...linkProps}
                                className={cn(
                                    "group relative rounded-xl px-5 py-3 text-lg font-semibold text-foreground",
                                    "transition-all duration-300 ease-out",
                                    "hover:text-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-primary/10",
                                    "active:scale-[0.98]",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
                                )}
                            >
                                <span className="relative z-10">{item.label}</span>
                                <span className="absolute inset-x-3 -bottom-1.5 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100" />
                                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </LinkComponent>
                        );
                    })}

                    {/* Plan Your Visit Button - Modern & Bold with Gold */}
                    <Link
                        href="/visit"
                        className={cn(
                            "ml-3 group relative inline-flex items-center justify-center gap-2.5 overflow-hidden",
                            "bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary",
                            "text-white font-bold rounded-xl px-7 py-3.5 text-lg",
                            "shadow-xl shadow-primary/30 transition-all duration-300 ease-out",
                            "hover:scale-[1.08] hover:shadow-2xl hover:shadow-[hsl(var(--gold-accent))]/50",
                            "hover:-translate-y-1",
                            "active:scale-[0.98]",
                            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            "before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0",
                            "before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                        )}
                    >
                        <span className="relative z-10">Plan a Visit</span>
                        <svg
                            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>

                    {/* Visual Separator - Enhanced */}
                    <div className="mx-4 h-10 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" aria-hidden="true" />

                    {/* Church Center Button - Subtle & Offset */}
                    <Link
                        href="https://gcchurchpa.churchcenter.com/home"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "group relative inline-flex items-center justify-center gap-1.5",
                            "bg-white/60 backdrop-blur-md border border-primary/25",
                            "text-primary font-medium rounded-lg px-3.5 py-2 text-sm",
                            "transition-all duration-300 ease-out",
                            "hover:bg-white/90 hover:border-primary/50 hover:text-primary",
                            "hover:shadow-md hover:-translate-y-0.5",
                            "active:scale-[0.98]",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2",
                            "before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-br before:from-primary/0 before:via-primary/5 before:to-primary/0",
                            "before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100"
                        )}
                        title="Church Center"
                    >
                        <span className="relative z-10">Church Center</span>
                        <svg
                            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 relative z-10 opacity-70 group-hover:opacity-100"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </Link>
                </div>

                <div className="flex items-center md:hidden">
                    <button
                        type="button"
                        className={cn(
                            "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20",
                            "bg-gradient-to-br from-primary/5 to-primary/10 text-foreground shadow-sm transition-all duration-300",
                            "hover:bg-gradient-to-br hover:from-primary/10 hover:to-primary/15 hover:text-primary hover:scale-110",
                            "active:scale-95",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
                        )}
                        onClick={() => setOpen(true)}
                        aria-label="Open menu"
                        aria-haspopup="dialog"
                        aria-expanded={open}
                        aria-controls="mobile-drawer"
                    >
                        <Menu className="h-5 w-5 transition-transform duration-300" />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="backdrop"
                        className="fixed inset-0 z-[60] bg-background/90 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.aside
                        key="drawer"
                        id="mobile-drawer"
                        role="dialog"
                        aria-modal="true"
                        className={cn(
                            "fixed inset-y-0 right-0 z-[70] w-[88%] max-w-sm border-l border-primary/20",
                            "bg-card/95 backdrop-blur-xl p-4 pt-3 shadow-2xl",
                            "supports-[backdrop-filter]:bg-card/80"
                        )}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 320, damping: 34 }}
                    >
                        <div className="flex items-center justify-between">
                            <div className={cn("flex items-center", showChurchNameInNavbar && "gap-3")}>
                                <div className="relative h-12 w-32 overflow-hidden rounded-md ring-1 ring-border">
                                    {logo ? (
                                        <Image
                                            src={logo}
                                            alt={churchName}
                                            width={128}
                                            height={48}
                                            className="h-12 w-32 object-contain"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/10 to-white/5 text-white">
                                            <span className="text-sm font-semibold">LC</span>
                                        </div>
                                    )}
                                </div>
                                {showChurchNameInNavbar && (
                                    <span className="text-base font-semibold text-foreground font-cinzel">
                                        {churchName}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center">
                                <button
                                    type="button"
                                    className={cn(
                                        "inline-flex h-9 w-9 items-center justify-center rounded-md border border-input",
                                        "bg-background text-foreground shadow-sm transition-colors",
                                        "hover:bg-accent hover:text-accent-foreground"
                                    )}
                                    onClick={() => setOpen(false)}
                                    aria-label="Close menu"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-6 divide-y divide-border/50">
                            <div className="flex flex-col gap-1 py-2">
                                {navItems.map(item => {
                                    const LinkComponent = item.external ? 'a' : Link;
                                    const linkProps = item.external 
                                        ? { 
                                            href: item.href, 
                                            target: '_blank', 
                                            rel: 'noopener noreferrer',
                                            onClick: () => setOpen(false)
                                          }
                                        : { 
                                            href: item.href,
                                            onClick: () => setOpen(false)
                                          };
                                    
                                    return (
                                        <LinkComponent
                                            key={item.href}
                                            {...linkProps}
                                            className={cn(
                                                "group relative rounded-xl px-3 py-3 text-base font-semibold text-foreground",
                                                "transition-all duration-300 ease-out",
                                                "hover:bg-gradient-to-r hover:from-primary/5 hover:to-primary/10 hover:text-primary",
                                                "hover:translate-x-1",
                                                "active:scale-[0.98]",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                                            )}
                                        >
                                            <span className="relative z-10">{item.label}</span>
                                            <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary rounded-r-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                                        </LinkComponent>
                                    );
                                })}
                                
                                {/* Plan Your Visit Button - Mobile */}
                                <Link
                                    href="/visit"
                                    className={cn(
                                        "mt-3 group relative inline-flex items-center justify-center gap-2.5 overflow-hidden w-full",
                                        "bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary",
                                        "text-white font-bold rounded-xl px-6 py-4 text-lg",
                                        "shadow-xl shadow-primary/30 transition-all duration-300 ease-out",
                                        "hover:scale-[1.02] hover:shadow-2xl hover:shadow-[hsl(var(--gold-accent))]/40",
                                        "active:scale-[0.98]",
                                        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2",
                                        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0",
                                        "before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                                    )}
                                    onClick={() => setOpen(false)}
                                >
                                    <span className="relative z-10">Plan a Visit</span>
                                    <svg
                                        className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </Link>

                                {/* Church Center Button - Mobile */}
                                <Link
                                    href="https://gcchurchpa.churchcenter.com/home"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        "mt-2 group relative inline-flex items-center justify-center gap-1.5 w-full",
                                        "bg-white/50 backdrop-blur-sm border border-primary/20",
                                        "text-primary font-medium rounded-lg px-4 py-2.5 text-sm",
                                        "transition-all duration-300 ease-out",
                                        "hover:bg-white/80 hover:border-primary/40 hover:text-primary",
                                        "hover:shadow-sm",
                                        "active:scale-[0.98]",
                                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                                    )}
                                    onClick={() => setOpen(false)}
                                >
                                    <span className="relative z-10">Church Center</span>
                                    <svg
                                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 relative z-10 opacity-70 group-hover:opacity-100"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </header>
    );
}
