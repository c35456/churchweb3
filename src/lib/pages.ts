import { getPageContent as getStrapiPageContent } from "./strapi";
import { PageContent, PageBlock } from "./pageBlocks";

export type PagesContent = {
    [key: string]: PageContent;
};

export async function getPageContent(pageSlug: string): Promise<(PageContent & { beliefsContent?: any; connectContent?: any; visitContent?: any; sermonsContent?: any }) | null> {
    try {
        const content = await getStrapiPageContent(pageSlug);
        
        if (!content) {
            console.warn(`No content found for page "${pageSlug}"`);
            return null;
        }
        
        // Return content even if blocks are empty - pages might have only beliefsContent/connectContent/visitContent/sermonsContent
        return {
            title: content.title || "",
            blocks: content.blocks || [],
            beliefsContent: content.beliefsContent || null,
            connectContent: content.connectContent || null,
            visitContent: content.visitContent || null,
            sermonsContent: content.sermonsContent || null,
        };
    } catch (error) {
        console.error(`Error fetching page content for "${pageSlug}":`, error);
        return null;
    }
}

export async function getAllPagesContent(): Promise<PagesContent> {
    const pageFiles = [
        "about",
        "visit",
        "beliefs",
        "sermons",
        "leadership",
        "how-to-connect",
        "contact",
        "events",
        "give",
        "ministries",
        "groups",
        "privacy",
    ];

    const pages: PagesContent = {};
    for (const slug of pageFiles) {
        try {
            const content = await getPageContent(slug);
            if (content) {
                pages[slug] = content;
            }
        } catch {
            // Skip missing pages
        }
    }

    return pages;
}

export const revalidate = 60;
