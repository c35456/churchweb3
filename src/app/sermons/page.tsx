import { getSiteSettings } from "@/lib/site";
import SermonsList from "@/components/SermonsList";
import { BookOpen } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

export default async function SermonsPage() {
    const settings = await getSiteSettings();
    const sermonsUrl = settings?.sermonsUrl || 'https://gcchurchpa.churchcenter.com/channels/5927';
    
    // Check if Planning Center API is configured
    const hasPlanningCenterAPI = !!(
        process.env.PLANNING_CENTER_APPLICATION_ID && 
        process.env.PLANNING_CENTER_SECRET
    );

    // If API is not configured, redirect to Church Center
    if (!hasPlanningCenterAPI) {
        const { redirect } = await import("next/navigation");
        redirect(sermonsUrl);
    }

    return (
        <div className="w-full pt-24 sm:pt-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-primary/8 via-accent/6 via-secondary/5 to-card p-8 sm:p-10 lg:p-12">
                    {/* Page Title */}
                    <div className="mb-10 text-center">
                        <div className="flex items-center justify-center gap-4 mb-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent/50 to-secondary rounded-2xl blur-lg opacity-50"></div>
                                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary via-accent/60 to-secondary flex items-center justify-center transform rotate-[-3deg] shadow-xl">
                                    <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
                                </div>
                            </div>
                            <h1 className="font-cinzel text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                                Sermons
                            </h1>
                        </div>
                        <p className="text-muted-foreground text-lg">
                            Watch or listen to our latest messages
                        </p>
                    </div>

                    {/* Sermons List */}
                    <SermonsList />

                    {/* Fallback Link */}
                    <div className="mt-8 text-center">
                        <a
                            href={sermonsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                        >
                            View all sermons on Church Center
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
