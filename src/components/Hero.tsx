"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { marked } from "marked";
import DOMPurify from "dompurify";

type HeroProps = {
    settings?: {
        heroHeader?: string;
        heroText?: string;
        heroImages?: string[];
    };
};

// Convert HSL string (e.g., "202 27% 50%") to RGB
function hslToRgb(hsl: string): { r: number; g: number; b: number } {
    const parts = hsl.split(' ');
    const h = parseFloat(parts[0]) / 360;
    const s = parseFloat(parts[1]) / 100;
    const l = parseFloat(parts[2]) / 100;

    let r, g, b;

    if (s === 0) {
        r = g = b = l;
    } else {
        const hue2rgb = (p: number, q: number, t: number) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1/6) return p + (q - p) * 6 * t;
            if (t < 1/2) return q;
            if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
            return p;
        };

        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        r = hue2rgb(p, q, h + 1/3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1/3);
    }

    return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255)
    };
}

// Animated light beams using canvas
function LightBeams() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const beams: Array<{ x: number; y: number; angle: number; length: number }> = [];

        for (let i = 0; i < 8; i++) {
            beams.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.6,
                angle: Math.random() * Math.PI * 2,
                length: 200 + Math.random() * 300,
            });
        }

        let animationId: number;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.save();

            beams.forEach((beam) => {
                beam.angle += 0.002;
                beam.x += Math.cos(beam.angle) * 0.5;
                beam.y += Math.sin(beam.angle) * 0.3;

                if (beam.x < 0) beam.x = canvas.width;
                if (beam.x > canvas.width) beam.x = 0;
                if (beam.y < 0) beam.y = canvas.height * 0.6;
                if (beam.y > canvas.height * 0.6) beam.y = 0;

                // Get secondary color from CSS variables (set by ColorSystem from settings)
                const root = document.documentElement;
                const secondaryHsl = getComputedStyle(root).getPropertyValue('--secondary').trim();
                const secondaryRgb = hslToRgb(secondaryHsl);
                
                const gradient = ctx.createLinearGradient(beam.x, beam.y, beam.x + Math.cos(beam.angle) * beam.length, beam.y + Math.sin(beam.angle) * beam.length);
                gradient.addColorStop(0, `rgba(${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}, 0.4)`);
                gradient.addColorStop(0.5, `rgba(${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}, 0.2)`);
                gradient.addColorStop(1, `rgba(${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}, 0)`);

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(beam.x, beam.y);
                ctx.lineTo(beam.x + Math.cos(beam.angle) * beam.length, beam.y + Math.sin(beam.angle) * beam.length);
                ctx.stroke();
            });

            ctx.restore();
            animationId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

export default function Hero(props: HeroProps) {
    const { settings } = props;

    const heroHeader = settings?.heroHeader || "";
    const heroText = settings?.heroText || "";
    const heroImages = settings?.heroImages || [];
    
    // Use heroImages array
    const images = heroImages;
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

    // Auto-rotate images every 5 seconds
    React.useEffect(() => {
        if (images.length <= 1) return;
        
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [images.length]);

    // Render hero content with heroHeader and heroText
    const renderHeroContent = () => {
        // Use heroHeader for the main heading, heroText for the paragraph
        const displayHeader = heroHeader || "Welcome";
        const displayText = heroText || "A welcoming community of faith";

        return (
            <>
                <div className="relative">
                    <h1 
                        className={cn(
                            "relative font-black text-white mb-4 sm:mb-5 lg:mb-6 tracking-[-0.02em] sm:tracking-[-0.03em]"
                        )}
                        style={{
                            fontSize: 'clamp(1.75rem, 3.5vw + 0.5rem, 3rem)',
                            lineHeight: '1.2',
                            textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 2px 8px rgba(0,0,0,0.7), 0 0 40px rgba(0,0,0,0.5)',
                            textRendering: 'optimizeLegibility',
                            WebkitFontSmoothing: 'antialiased',
                            letterSpacing: '-0.02em'
                        }}
                    >
                        {displayHeader}
                    </h1>
                    <div 
                        className="w-32 sm:w-40 lg:w-48 h-1 sm:h-1.5 lg:h-2 rounded-full mb-4 sm:mb-5 lg:mb-6"
                        style={{
                            background: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), transparent)',
                            boxShadow: '0 0 12px hsl(var(--primary) / 0.6), 0 0 6px hsl(var(--secondary) / 0.4)'
                        }}
                    />
                </div>
                <p 
                    className={cn(
                        "max-w-2xl lg:max-w-3xl font-medium text-white leading-relaxed mb-6 sm:mb-8"
                    )}
                    style={{
                        fontSize: 'clamp(1rem, 1.75vw + 0.5rem, 1.375rem)',
                        lineHeight: '1.75',
                        textShadow: '0 3px 15px rgba(0,0,0,0.85), 0 1px 6px rgba(0,0,0,0.7)',
                        textRendering: 'optimizeLegibility',
                        letterSpacing: '0.01em'
                    }}
                >
                    {displayText}
                </p>
                {/* Plan a Visit Button - Amazing & Modern */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                        duration: 0.6, 
                        delay: 0.8,
                        ease: [0.16, 1, 0.3, 1]
                    }}
                >
                    <Link
                        href="/visit"
                        className={cn(
                            "group relative inline-flex items-center justify-center gap-3 overflow-hidden",
                            "bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary",
                            "text-white font-bold rounded-2xl px-10 py-5 text-xl",
                            "shadow-2xl shadow-primary/40 transition-all duration-300",
                            "hover:scale-110 hover:shadow-3xl hover:shadow-[hsl(var(--gold-accent))]/60",
                            "hover:-translate-y-1",
                            "active:scale-[0.98]",
                            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-primary",
                            "will-change-transform",
                            "before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/30 before:to-white/0",
                            "before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                        )}
                    >
                        <span className="relative z-10">Plan a Visit</span>
                        <svg
                            className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-2 relative z-10"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </motion.div>
            </>
        );
    };


    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden -mt-20 pt-20">
            {/* Background Images - Slideshow */}
            <div className="absolute inset-0 top-0 z-0">
                {images.length > 0 ? (
                    <>
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 transition-opacity duration-1000 ${
                                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <Image
                                    src={image}
                                    alt=""
                                    fill
                                    priority={index === 0}
                                    className="object-cover"
                                    style={{ objectPosition: 'center center' }}
                                    aria-hidden="true"
                                    unoptimized={image.includes('/uploads/') || image.startsWith('http://localhost:1337')}
                                />
                            </div>
                        ))}
                    </>
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-background via-muted to-background" />
                )}
                <div className="absolute inset-0 bg-black/35" />
                
                {/* Slideshow Indicators */}
                {images.length > 1 && (
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentImageIndex(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    index === currentImageIndex
                                        ? 'w-8 bg-primary'
                                        : 'w-2 bg-primary/40 hover:bg-primary/60'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Animated Light Beams */}
            <LightBeams />

            {/* Content */}
            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
                <div className="relative min-h-[70vh] flex items-end pb-16 sm:pb-20 lg:pb-24 xl:pb-28">
                    {/* Content - Left aligned, moved down and right */}
                    <div className="max-w-4xl w-full ml-12 sm:ml-16 lg:ml-20 xl:ml-24">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ 
                                duration: 0.9, 
                                ease: [0.16, 1, 0.3, 1],
                                type: "spring",
                                stiffness: 100
                            }}
                            className="space-y-5 sm:space-y-6 lg:space-y-7"
                            style={{
                                textRendering: 'optimizeLegibility',
                                WebkitFontSmoothing: 'antialiased',
                                MozOsxFontSmoothing: 'grayscale'
                            }}
                        >
                            {renderHeroContent()}
                        </motion.div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes gradientShift {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
                @keyframes shimmer {
                    0% {
                        transform: translateX(-100%) skewX(-15deg);
                    }
                    100% {
                        transform: translateX(200%) skewX(-15deg);
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    * {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>
        </section>
    );
}

