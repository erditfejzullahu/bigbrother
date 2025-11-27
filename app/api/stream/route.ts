import { NextRequest, NextResponse } from "next/server";
import { generateStreamToken } from "@/lib/stream-token";

// Allowed domains for stream access
const ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    process.env.NEXT_PUBLIC_DOMAIN || "",
    // Add your production domain here
    // "https://yourdomain.com",
].filter(Boolean);

function checkOrigin(request: NextRequest): boolean {
    const origin = request.headers.get("origin");
    const referer = request.headers.get("referer");

    // Allow requests without origin (direct access, same-origin)
    if (!origin && !referer) {
        return true;
    }

    // Check origin
    if (origin && ALLOWED_ORIGINS.includes(origin)) {
        return true;
    }

    // Check referer
    if (referer) {
        try {
            const refererUrl = new URL(referer);
            const refererOrigin = `${refererUrl.protocol}//${refererUrl.host}`;
            if (ALLOWED_ORIGINS.includes(refererOrigin)) {
                return true;
            }
        } catch (e) {
            // Invalid referer URL
        }
    }

    return false;
}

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
    // Check if request is from allowed origin
    if (!checkOrigin(request)) {
        return NextResponse.json(
            { error: "Access denied" },
            { status: 403 }
        );
    }

    const { searchParams } = new URL(request.url);
    const channel = searchParams.get("channel") || "bbvks-1-1";

    // Generate a unique, time-limited token for the playlist
    const token = generateStreamToken(channel, "playlist.m3u8");
    
    // Return the secure proxy URL instead of direct path
    const secureUrl = `/api/stream/proxy?token=${token}`;

    const origin = request.headers.get("origin");

    return NextResponse.json(
        {
            url: secureUrl,
            type: 'hls'
        },
        {
            headers: getCorsHeaders(origin),
        }
    );
}
