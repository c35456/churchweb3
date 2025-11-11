import { getHomepage } from "@/lib/homepage";
import Hero from "@/components/Hero";

export const revalidate = 0; // Disable caching temporarily to see fresh data

export default async function HomePage() {
    const homepage = await getHomepage();
    
    // Debug logging
    if (process.env.NODE_ENV === 'development') {
        console.log('🏠 Homepage component received:', {
            heroHeader: homepage?.heroHeader || 'empty',
            heroText: homepage?.heroText ? homepage.heroText.substring(0, 50) + '...' : 'empty',
            heroImagesCount: homepage?.heroImages?.length || 0,
        });
    }
    
    if (!homepage) {
        return (
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="rounded-2xl border-2 border-destructive/50 bg-destructive/10 p-6 sm:p-8 lg:p-10 max-w-2xl">
                    <h1 className="text-2xl font-bold text-destructive mb-4">Homepage Content Not Available</h1>
                    <p className="text-muted-foreground mb-4">
                        The website cannot load homepage content from Strapi. Please ensure:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        <li>Strapi is running at http://localhost:1337</li>
                        <li>API permissions are configured (Settings → Users & Permissions → Roles → Public)</li>
                        <li>Homepage content exists and is published in Strapi</li>
                    </ul>
                </div>
            </div>
        );
    }

    return (
        <div>
            <Hero settings={{ heroHeader: homepage.heroHeader, heroText: homepage.heroText, heroImages: homepage.heroImages }} />
        </div>
    );
}
