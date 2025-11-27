import { NextRequest, NextResponse } from "next/server";
import { verifyStreamToken } from "@/lib/stream-token";
import { readFile } from "fs/promises";
import { join } from "path";

// Allowed domains for stream access
const ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    process.env.NEXT_PUBLIC_DOMAIN || "",
].filter(Boolean);

function getCorsHeaders(origin: string | null) {
    const allowedOrigin = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];

    return {
        "Access-Control-Allow-Origin": allowedOrigin,
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
    };
}

export async function OPTIONS(request: NextRequest) {
    const origin = request.headers.get("origin");
    return new NextResponse(null, {
        status: 204,
        headers: getCorsHeaders(origin),
    });
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (!token) {
        return NextResponse.json(
            { error: "Token required" },
            { status: 401 }
        );
    }

    // Verify the token
    const payload = verifyStreamToken(token);
    
    if (!payload) {
        return NextResponse.json(
            { error: "Invalid or expired token" },
            { status: 403 }
        );
    }

    try {
        // Construct the file path
        const streamsDir = join(process.cwd(), "public", "streams");
        const filePath = join(streamsDir, payload.channel, payload.file);

        // Security check: ensure the file path is within the streams directory
        if (!filePath.startsWith(streamsDir)) {
            return NextResponse.json(
                { error: "Invalid file path" },
                { status: 403 }
            );
        }

        // Read the file
        let fileContent = await readFile(filePath);

        // Determine content type based on file extension
        let contentType = "application/octet-stream";
        if (payload.file.endsWith(".m3u8")) {
            contentType = "application/vnd.apple.mpegurl";
            
            // Rewrite playlist URLs to use tokenized proxy
            const playlistContent = fileContent.toString('utf-8');
            const lines = playlistContent.split('\n');
            const rewrittenLines = lines.map(line => {
                // Check if line is a segment file reference (ends with .ts or .m3u8)
                if (line.trim() && !line.startsWith('#') && (line.endsWith('.ts') || line.endsWith('.m3u8'))) {
                    // Generate a new token for this segment
                    const { generateStreamToken } = require('@/lib/stream-token');
                    const segmentToken = generateStreamToken(payload.channel, line.trim());
                    return `/api/stream/proxy?token=${segmentToken}`;
                }
                return line;
            });
            
            fileContent = Buffer.from(rewrittenLines.join('\n'), 'utf-8');
        } else if (payload.file.endsWith(".ts")) {
            contentType = "video/mp2t";
        }

        const origin = request.headers.get("origin");

        return new NextResponse(fileContent, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Cache-Control": "no-cache, no-store, must-revalidate",
                ...getCorsHeaders(origin),
            },
        });
    } catch (error) {
        console.error("Error serving stream file:", error);
        return NextResponse.json(
            { error: "File not found" },
            { status: 404 }
        );
    }
}
