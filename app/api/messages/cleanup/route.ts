import { NextRequest, NextResponse } from "next/server";
import { deleteOldMessages } from "@/lib/cron-jobs";

/**
 * POST /api/messages/cleanup
 * Manually trigger deletion of messages older than 30 minutes
 */
export async function POST(req: NextRequest) {
    try {
        const deletedCount = await deleteOldMessages();

        return NextResponse.json({
            success: true,
            deletedCount,
            message: `Successfully deleted ${deletedCount} messages older than 30 minutes`,
        });
    } catch (error) {
        console.error("Error in cleanup endpoint:", error);
        return NextResponse.json(
            {
                success: false,
                error: "Failed to delete old messages",
            },
            { status: 500 }
        );
    }
}
