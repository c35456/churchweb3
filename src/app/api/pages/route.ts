import { NextRequest, NextResponse } from "next/server";
import { getAllPagesContent, saveAllPagesContent, getPageContent, savePageContent } from "@/lib/pages";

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

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { page, title, content } = body;

        if (page) {
            // Save single page
            const success = await savePageContent(page, { title, content });
            if (!success) {
                return NextResponse.json({ error: "Failed to save page" }, { status: 500 });
            }
            return NextResponse.json({ success: true });
        }

        // Save all pages
        const { pages } = body;
        if (!pages || typeof pages !== "object") {
            return NextResponse.json({ error: "Invalid pages data" }, { status: 400 });
        }

        const success = await saveAllPagesContent(pages);
        if (!success) {
            return NextResponse.json({ error: "Failed to save pages" }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Failed to save pages:", error);
        return NextResponse.json({ error: "Failed to save pages" }, { status: 500 });
    }
}

