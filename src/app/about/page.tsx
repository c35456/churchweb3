import { getSiteSettings } from "@/lib/site";
import { getPageContent } from "@/lib/pages";
import PageBlocks from "@/components/PageBlocks";

export const revalidate = 60;

export default async function AboutPage() {
    const settings = await getSiteSettings();
    const pageContent = await getPageContent("about");
    const title = pageContent?.title || `About ${settings.churchName}`;
    const blocks = pageContent?.blocks || [];

    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-primary/8 via-accent/5 to-secondary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                </div>
                <PageBlocks blocks={blocks} settings={settings} />
            </div>
        </div>
    );
}

