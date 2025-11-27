import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // Rate limit: 5 color changes per hour
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 5,
        windowSeconds: 3600,
        identifier: () => session.user.id,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    try {
        const { color } = await request.json();

        // Validate hex color
        if (!/^#[0-9A-F]{6}$/i.test(color)) {
            return NextResponse.json({ error: "Invalid color format" }, { status: 400 });
        }

        await prisma.user.update({
            where: { id: session.user.id },
            data: { usernameColor: color },
        });

        return NextResponse.json({ success: true, color });
    } catch (error: any) {
        console.error("Color update error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to update color" },
            { status: 500 }
        );
    }
}
