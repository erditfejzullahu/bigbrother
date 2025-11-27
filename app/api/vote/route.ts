import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/rate-limit";

// Vote types
const VOTE_TYPES = ["LIKE", "FLOWER", "HEART", "DISLIKE"] as const;
type VoteType = typeof VOTE_TYPES[number];

export async function GET(request: NextRequest) {
    // Rate limit: 50 requests per minute
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 200,
        windowSeconds: 60,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    try {
        const participants = await prisma.participant.findMany({
            include: {
                votes: {
                    select: {
                        voteType: true,
                    },
                },
            },
        });

        // Count votes by type for each participant
        const participantsWithVotes = participants.map((participant) => {
            const voteCounts = {
                LIKE: 0,
                FLOWER: 0,
                HEART: 0,
                DISLIKE: 0,
                total: 0,
            };

            participant.votes.forEach((vote) => {
                const type = vote.voteType as VoteType;
                if (VOTE_TYPES.includes(type)) {
                    voteCounts[type]++;
                    voteCounts.total++;
                }
            });

            return {
                id: participant.id,
                name: participant.name,
                image: participant.image,
                votes: voteCounts,
            };
        });

        return NextResponse.json(participantsWithVotes);
    } catch (error) {
        console.error("Error fetching participants:", error);
        return NextResponse.json(
            { error: "Failed to fetch participants" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return NextResponse.json(
            { error: "Ju lutem hyni për të votuar" },
            { status: 401 }
        );
    }
    // Rate limit: 10 votes per hour
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 30,
        windowSeconds: 60,
        identifier: () => session.user.id,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }



    try {
        const { participantId, voteType } = await request.json();

        if (!participantId || !voteType) {
            return NextResponse.json(
                { error: "Participant ID dhe lloji i votës janë të detyrueshëm" },
                { status: 400 }
            );
        }

        if (!VOTE_TYPES.includes(voteType)) {
            return NextResponse.json(
                { error: "Lloji i votës nuk është valid" },
                { status: 400 }
            );
        }

        // Check if user already voted for this participant recently (3 hours)
        const recentVote = await prisma.vote.findFirst({
            where: {
                userId: session.user.id,
                participantId,
                createdAt: {
                    gte: new Date(Date.now() - 10 * 60 * 1000),
                },
            },
        });

        if (recentVote) {
            return NextResponse.json(
                { error: "Mund të votoni një herë çdo 10 minuta për këtë pjesëmarrës" },
                { status: 429 }
            );
        }

        // Create the vote
        await prisma.vote.create({
            data: {
                userId: session.user.id,
                participantId,
                voteType,
            },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error voting:", error);
        return NextResponse.json(
            { error: "Votimi dështoi" },
            { status: 500 }
        );
    }
}
