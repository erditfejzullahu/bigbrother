import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
    // Rate limit: 50 requests per minute
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 50,
        windowSeconds: 60,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                username: true,
                image: true,
            },
            take: 100,
        });

        return NextResponse.json(users);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}
