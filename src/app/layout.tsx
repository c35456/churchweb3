import { Inter, Cinzel } from "next/font/google";
import { getSiteSettings } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ColorSystem from "@/components/ColorSystem";
import NetlifyIdentityHandler from "@/components/NetlifyIdentityHandler";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const cinzel = Cinzel({
    subsets: ["latin"],
    variable: "--font-cinzel",
    display: "swap",
});

export async function generateMetadata() {
    const settings = await getSiteSettings();
    const metadata = settings.metadata || {};
    const churchName = settings.churchName || "Church Website";
    const tagline = settings.tagline || "A welcoming community of faith";
    
    return {
        title: metadata.title || `${churchName} - ${tagline}`,
        description: metadata.description || tagline,
        keywords: metadata.keywords || undefined,
        authors: metadata.author ? [{ name: metadata.author }] : undefined,
        robots: metadata.robots || "index, follow",
        openGraph: {
            title: metadata.title || `${churchName} - ${tagline}`,
            description: metadata.description || tagline,
            type: (metadata.ogType as "website" | "article" | undefined) || "website",
            images: metadata.ogImage ? [{ url: metadata.ogImage }] : undefined,
        },
        twitter: {
            card: (metadata.twitterCard as "summary" | "summary_large_image" | undefined) || "summary_large_image",
            title: metadata.title || `${churchName} - ${tagline}`,
            description: metadata.description || tagline,
            images: metadata.ogImage ? [metadata.ogImage] : undefined,
        },
    };
}

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const settings = await getSiteSettings();

    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${cinzel.variable} font-sans antialiased bg-gradient-to-br from-background via-primary/3 via-accent/2 via-secondary/2 to-background min-h-screen relative overflow-x-hidden`}>
                <NetlifyIdentityHandler />
                <div className="relative z-10">
                <ColorSystem primary={settings.primaryColor} secondary={settings.secondaryColor} accent={settings.accentColor} />
                <Navbar settings={{ churchName: settings.churchName, logo: settings.logo, showChurchNameInNavbar: settings.showChurchNameInNavbar }} />
                <main className="relative">{children}</main>
                <Footer settings={settings} />
                </div>
            </body>
        </html>
    );
}
