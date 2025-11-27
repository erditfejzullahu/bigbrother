import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const username = process.argv[2];

    if (!username) {
        console.error("Please provide a username to promote.");
        console.log("Usage: npx tsx scripts/promote-admin.ts <username>");
        process.exit(1);
    }

    const user = await prisma.user.findUnique({
        where: { username },
    });

    if (!user) {
        console.error(`User with username "${username}" not found.`);
        process.exit(1);
    }

    const updated = await prisma.user.update({
        where: { username },
        data: { role: "ADMIN" },
    });

    console.log(`Successfully promoted ${updated.username} to ADMIN.`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
