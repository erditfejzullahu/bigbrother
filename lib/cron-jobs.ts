import cron from "node-cron";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Deletes messages that are 30 minutes old or more
 */
export async function deleteOldMessages() {
    try {
        const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);

        const result = await prisma.message.deleteMany({
            where: {
                createdAt: {
                    lte: thirtyMinutesAgo,
                },
            },
        });

        console.log(`[Cron Job] Deleted ${result.count} messages older than 30 minutes`);
        return result.count;
    } catch (error) {
        console.error("[Cron Job] Error deleting old messages:", error);
        throw error;
    }
}

/**
 * Initializes all cron jobs
 */
export function initializeCronJobs() {
    // Run every hour (at minute 0)
    // Cron format: minute hour day month weekday
    // "0 * * * *" means: at minute 0 of every hour
    cron.schedule("0 * * * *", async () => {
        console.log("[Cron Job] Running scheduled task: Delete old messages");
        await deleteOldMessages();
    });

    console.log("[Cron Job] Initialized: Delete messages older than 30 minutes (runs every hour)");
}
