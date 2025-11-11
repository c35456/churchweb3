"use client";

import React from "react";
import { colorScheme } from "@/lib/colors";

type ColorSystemProps = {
    primary?: string;
    secondary?: string;
    accent?: string;
};

// Convert hex to HSL format (without hsl() wrapper, just the values)
function hexToHsl(hex: string): string {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        
        switch (max) {
            case r:
                h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                break;
            case g:
                h = ((b - r) / d + 2) / 6;
                break;
            case b:
                h = ((r - g) / d + 4) / 6;
                break;
        }
    }
    
    h = Math.round(h * 360);
    s = Math.round(s * 100);
    const light = Math.round(l * 100);
    
    return `${h} ${s}% ${light}%`;
}

// Convert hex to RGB for use in rgba()
function hexToRgb(hex: string): { r: number; g: number; b: number } {
    hex = hex.replace("#", "");
    return {
        r: parseInt(hex.substring(0, 2), 16),
        g: parseInt(hex.substring(2, 4), 16),
        b: parseInt(hex.substring(4, 6), 16),
    };
}

export default function ColorSystem(props: ColorSystemProps) {
    // Use provided colors from settings (required, no fallbacks)
    const primary = props.primary || "#455560";
    const secondary = props.secondary || "#5D87A1";
    const accent = props.accent || "#A17D5D";

    // Helper function to adjust lightness for dark mode
    const adjustForDarkMode = (hsl: string, targetLightness: number = 65): string => {
        const parts = hsl.split(" ");
        const h = parts[0];
        const s = parts[1];
        return `${h} ${s} ${targetLightness}%`;
    };

    React.useEffect(() => {
        const root = document.documentElement;
        
        // Convert hex to HSL and set CSS variables (base/light mode)
        const primaryHsl = hexToHsl(primary);
        const secondaryHsl = hexToHsl(secondary);
        const accentHsl = hexToHsl(accent);
        
        root.style.setProperty("--primary", primaryHsl);
        root.style.setProperty("--secondary", secondaryHsl);
        root.style.setProperty("--accent", accentHsl);
        
        // Calculate foreground colors based on lightness
        const [, , pl] = primaryHsl.split(" ").map(v => parseFloat(v));
        root.style.setProperty("--primary-foreground", pl > 50 ? "207 29% 15%" : "0 0% 100%");
        
        const [, , sl] = secondaryHsl.split(" ").map(v => parseFloat(v));
        root.style.setProperty("--secondary-foreground", sl > 50 ? "207 29% 15%" : "0 0% 100%");
        
        const [, , al] = accentHsl.split(" ").map(v => parseFloat(v));
        root.style.setProperty("--accent-foreground", al > 50 ? "207 29% 15%" : "0 0% 100%");
        
        // Calculate dark mode colors - increase lightness for better contrast on dark backgrounds
        // Extract hue and saturation from base colors, increase lightness to ~65-70%
        const primaryParts = primaryHsl.split(" ");
        const secondaryParts = secondaryHsl.split(" ");
        const accentParts = accentHsl.split(" ");
        
        // For dark mode, increase lightness while preserving hue and saturation
        const darkPrimary = `${primaryParts[0]} ${primaryParts[1]} ${Math.min(70, Math.max(55, parseFloat(primaryParts[2]) + 20))}%`;
        const darkSecondary = `${secondaryParts[0]} ${secondaryParts[1]} ${Math.min(70, Math.max(55, parseFloat(secondaryParts[2]) + 15))}%`;
        const darkAccent = `${accentParts[0]} ${accentParts[1]} ${Math.min(70, Math.max(55, parseFloat(accentParts[2]) + 15))}%`;
        
        // Note: Dark mode variables are set on .dark class via style attribute if needed
        // For now, the CSS fallbacks handle dark mode, but we could dynamically inject these too
    }, [primary, secondary, accent]);

    return null;
}

// Export hexToRgb for use in components that need RGB values
export { hexToRgb };
