import { getSiteSettings } from "@/lib/site";
import { getPageContent } from "@/lib/pages";
import PageBlocks from "@/components/PageBlocks";

export const revalidate = 60;

export default async function BeliefsPage() {
    const settings = await getSiteSettings();
    const pageContent = await getPageContent("beliefs");
    
    // Check if pageContent exists and has beliefsContent
    if (!pageContent) {
        return (
            <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
                <div className="rounded-2xl border-2 border-destructive/50 bg-destructive/10 p-6 sm:p-8 lg:p-10">
                    <h1 className="text-2xl font-bold text-destructive mb-4">Content Not Available</h1>
                    <p className="text-muted-foreground">
                        The beliefs page content could not be loaded from Strapi. Please ensure:
                    </p>
                    <ul className="list-disc list-inside mt-4 space-y-2 text-muted-foreground">
                        <li>Strapi is running at http://localhost:1337</li>
                        <li>API permissions are configured (Settings → Users & Permissions → Roles → Public)</li>
                        <li>The beliefs page exists and is published in Strapi</li>
                    </ul>
                </div>
            </div>
        );
    }
    
    const title = pageContent.title || "Our Beliefs";
    const blocks = pageContent.blocks || [];
    const beliefsContent = pageContent.beliefsContent || settings?.beliefs;
    
    // Debug logging
    console.log('[BeliefsPage] Blocks received:', {
      blockCount: blocks.length,
      blockIds: blocks.map((b: any) => b.id),
      hasStatementOfFaith: blocks.some((b: any) => b.id === 'statement-of-faith'),
    });

    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6 pt-24 sm:pt-28">
            <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                </div>
                
                {/* What We Believe Section */}
                {beliefsContent?.whatWeBelieve && (
                    <div className="mb-8 prose prose-lg dark:prose-invert max-w-none">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-cinzel">What We Believe</h2>
                        {beliefsContent.whatWeBelieve.intro && (
                            <p className="mb-4">{beliefsContent.whatWeBelieve.intro}</p>
                        )}
                        
                        {beliefsContent.whatWeBelieve.characteristics && beliefsContent.whatWeBelieve.characteristics.length > 0 && (
                            <>
                                <p className="mb-2 font-semibold">Furthermore, we are:</p>
                                <ul className="list-disc list-inside space-y-2 mb-4 ml-4">
                                    {beliefsContent.whatWeBelieve.characteristics.map((item: string, index: number) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </>
                        )}
                        
                        {beliefsContent.whatWeBelieve.additionalInfo && (
                            <p className="mb-6">{beliefsContent.whatWeBelieve.additionalInfo}</p>
                        )}
                    </div>
                )}

                {/* Statement of Faith Section */}
                {beliefsContent?.statementOfFaith && (
                    <div className="mb-8 prose prose-lg dark:prose-invert max-w-none">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-cinzel">Statement of Faith</h2>
                        {beliefsContent.statementOfFaith.intro && (
                            <p className="mb-4">{beliefsContent.statementOfFaith.intro}</p>
                        )}
                        {beliefsContent.statementOfFaith.quote && (
                            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-muted-foreground mb-6">
                                {beliefsContent.statementOfFaith.quote}
                            </blockquote>
                        )}
                    </div>
                )}

                {/* Page Blocks (if any exist) - This includes the Statement of Faith accordion */}
                {blocks && blocks.length > 0 && (
                    <PageBlocks blocks={blocks} settings={settings} />
                )}
            </div>
        </div>
    );
}

