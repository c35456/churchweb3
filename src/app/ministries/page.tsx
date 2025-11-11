import { getSiteSettings } from "@/lib/site";

export const revalidate = 60;

export default async function MinistriesPage() {
    const settings = await getSiteSettings();

    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Ministries
                    </h1>
                </div>
                <div className="space-y-4 text-lg text-foreground leading-relaxed">
                    <p>Discover the various ministries and ways to get involved at {settings.churchName}.</p>
                    <p>We offer programs for all ages and interests, from children&apos;s ministry to senior fellowship.</p>
                </div>
            </div>
        </div>
    );
}

