import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";

export async function GET() {
    try {
        const filePath = path.join(process.cwd(), "content", "settings.json");
        const jsonData = await readFile(filePath, "utf-8");
        const settings = JSON.parse(jsonData);
        return NextResponse.json(settings);
    } catch (error) {
        console.error("Error reading settings:", error);
        return NextResponse.json({ error: "Failed to read settings" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const filePath = path.join(process.cwd(), "content", "settings.json");
        await writeFile(filePath, JSON.stringify(body, null, 2), "utf-8");
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error writing settings:", error);
        return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
    }
}

