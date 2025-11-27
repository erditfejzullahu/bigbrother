import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Block ALL direct access to /streams/* directory
    // All stream access must go through the tokenized proxy at /api/stream/proxy
    if (pathname.startsWith("/streams/")) {
        return new NextResponse(
            JSON.stringify({ 
                error: "Direct access to sections is not allowed." 
            }), 
            { 
                status: 403,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: "/streams/:path*",
};
