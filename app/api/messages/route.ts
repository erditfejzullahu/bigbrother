import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
    // Rate limit: 100 requests per minute
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 200,
        windowSeconds: 60,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    try {
        const messages = await prisma.message.findMany({
            take: 50,
            orderBy: {
                createdAt: "asc",
            },
            include: {
                user: {
                    select: {
                        image: true,
                        usernameColor: true,
                        username: true
                    },
                },
            },
        });

        return NextResponse.json(messages);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
    }
}
