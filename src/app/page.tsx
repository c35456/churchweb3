import { getHomepage } from "@/lib/homepage";
import Hero from "@/components/Hero";

export default async function HomePage() {
    const homepage = await getHomepage();

    return (
        <div>
            <Hero settings={{ heroHeader: homepage.heroHeader, heroText: homepage.heroText, heroImages: homepage.heroImages }} />
        </div>
    );
}
