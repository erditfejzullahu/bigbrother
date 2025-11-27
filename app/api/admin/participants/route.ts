import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { checkAdmin } from "@/lib/admin-check";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    try {
        const participants = await prisma.participant.findMany({
            orderBy: { name: 'asc' },
        });
        return NextResponse.json(participants);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch participants" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    const isAdmin = await checkAdmin();
    if (!isAdmin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    try {
        const body = await req.json();
        const { name, image } = body;

        const participant = await prisma.participant.create({
            data: {
                name,
                image,
            },
        });
        return NextResponse.json(participant);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create participant" }, { status: 500 });
    }
}
