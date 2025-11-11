import { NextRequest, NextResponse } from "next/server";
import { getAllPagesContent, getPageContent } from "@/lib/pages";

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = searchParams.get("page");

        if (page) {
            // Get single page
            const content = await getPageContent(page);
            if (!content) {
                return NextResponse.json({ error: "Page not found" }, { status: 404 });
            }
            return NextResponse.json(content);
        }

        // Get all pages
        const pages = await getAllPagesContent();
        return NextResponse.json(pages);
    } catch (error) {
        console.error("Failed to get pages:", error);
        return NextResponse.json({ error: "Failed to get pages" }, { status: 500 });
    }
}

// POST handler removed - pages are now managed through Strapi CMS

