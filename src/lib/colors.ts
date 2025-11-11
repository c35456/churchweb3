/**
 * Color Scheme - Single Source of Authority
 * Based on church logo colors:
 * - Slate Blue (#5D87A1) - for hyperlinks and interactive elements
 * - Darker Slate (#455560) - for navigation links and primary actions
 */

export const colorScheme = {
    // Primary brand color (darker slate from logo)
    primary: {
        hex: "#455560",
        hsl: "207 29% 31%", // Converted from #455560
        name: "Darker Slate",
        usage: "Navigation links, primary buttons, key brand elements"
    },
    
    // Secondary brand color (slate blue from logo) 
    secondary: {
        hex: "#5D87A1",
        hsl: "202 27% 50%", // Converted from #5D87A1
        name: "Slate Blue",
        usage: "Hyperlinks, interactive elements, hover states"
    },
    
    // Accent color (complementary warm tone)
    accent: {
        hex: "#A17D5D",
        hsl: "28 29% 50%", // Warm complementary color
        name: "Warm Accent",
        usage: "Highlights, CTAs, special emphasis"
    },
    
    // Professional accent color (deep teal - sophisticated and modern)
    goldAccent: {
        hex: "#2D7A7A",
        hsl: "180 45% 32%", // Deep professional teal
        name: "Professional Accent",
        usage: "Premium elements, special highlights, elegant accents"
    },
    
    // Neutral palette for backgrounds and text
    neutrals: {
        background: {
            light: "#FFFFFF",
            dark: "#0A0E12"
        },
        foreground: {
            light: "#1A1F26",
            dark: "#F5F7FA"
        }
    }
};

/**
 * Get HSL values for CSS variables
 */
export function getThemeColors() {
    return {
        primary: colorScheme.primary.hsl,
        secondary: colorScheme.secondary.hsl,
        accent: colorScheme.accent.hsl,
        goldAccent: colorScheme.goldAccent.hsl,
    };
}

/**
 * Convert hex to HSL format (for CSS variables)
 */
export function hexToHsl(hex: string): string {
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

