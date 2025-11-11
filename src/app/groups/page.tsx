import { getSiteSettings } from "@/lib/site";

export const revalidate = 60;

export default async function GroupsPage() {
    const settings = await getSiteSettings();

    return (
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="rounded-3xl border-2 border-secondary/60 bg-gradient-to-br from-card via-secondary/10 via-accent/5 to-primary/5 p-12">
                <div className="text-center mb-10">
                    <h1 className="font-cinzel text-4xl font-bold mb-10 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Small Groups
                    </h1>
                </div>
                <div className="space-y-4 text-lg text-foreground leading-relaxed">
                    <p>Join a small group at {settings.churchName} and build deeper relationships with fellow believers.</p>
                    <p>Small groups meet regularly for Bible study, prayer, and fellowship in homes throughout our community.</p>
                </div>
            </div>
        </div>
    );
}

