import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ participantId: string }> }
) {
    // Rate limit: 100 requests per minute
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 200,
        windowSeconds: 60,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    const { participantId } = await params;

    // Get pagination parameters from query string
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // Validate pagination parameters
    const validPage = Math.max(1, page);
    const validLimit = Math.min(Math.max(1, limit), 50); // Max 50 per page
    const skip = (validPage - 1) * validLimit;

    try {
        // Get total count for pagination metadata
        const totalCount = await prisma.comment.count({
            where: {
                participantId,
            },
        });

        // Fetch paginated comments
        const comments = await prisma.comment.findMany({
            where: {
                participantId,
            },
            include: {
                user: {
                    select: {
                        username: true,
                        image: true,
                        usernameColor: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
            skip,
            take: validLimit,
        });

        const totalPages = Math.ceil(totalCount / validLimit);

        return NextResponse.json({
            comments,
            pagination: {
                page: validPage,
                limit: validLimit,
                totalCount,
                totalPages,
                hasMore: validPage < totalPages,
            },
        });
    } catch (error) {
        console.error("Error fetching comments:", error);
        return NextResponse.json(
            { error: "Failed to fetch comments" },
            { status: 500 }
        );
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ participantId: string }> }
) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return NextResponse.json(
            { error: "Ju lutem hyni për të komentuar" },
            { status: 401 }
        );
    }
    // Rate limit: 10 comments per hour
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 10,
        windowSeconds: 3600,
        identifier: () => session.user.id,
    });

    console.log(rateLimitResult);


    if (rateLimitResult) {
        return rateLimitResult;
    }

    const { participantId } = await params;

    try {
        const { content, imageUrl } = await request.json();

        if (!content || content.trim().length === 0) {
            return NextResponse.json(
                { error: "Komenti nuk mund të jetë bosh" },
                { status: 400 }
            );
        }

        if (content.length > 500) {
            return NextResponse.json(
                { error: "Komenti nuk mund të jetë më i gjatë se 500 karaktere" },
                { status: 400 }
            );
        }

        const comment = await prisma.comment.create({
            data: {
                content: content.trim(),
                imageUrl,
                userId: session.user.id,
                participantId,
            },
            include: {
                user: {
                    select: {
                        username: true,
                        image: true,
                        usernameColor: true,
                    },
                },
            },
        });

        return NextResponse.json(comment);
    } catch (error) {
        console.error("Error creating comment:", error);
        return NextResponse.json(
            { error: "Komentimi dështoi" },
            { status: 500 }
        );
    }
}
