import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt"

const prisma = new PrismaClient();

async function main() {
    const participants = [
        { name: "Londrimi", image: "/uploads/participants/londrim.webp" },
        { name: "Ibro", image: "/uploads/participants/ibro.webp" },
        { name: "Sasa", image: "/uploads/participants/sasa.webp" },
        { name: "Shkurta", image: "/uploads/participants/shkurta.webp" },
        { name: "Kushtrimi", image: "/uploads/participants/kushtrimi.webp" },
        { name: "Labinoti", image: "/uploads/participants/labinoti.webp" },
        { name: "Benita", image: "/uploads/participants/benita.webp" },
        { name: "Eljona", image: "/uploads/participants/eljona.webp" },
        { name: "Alba", image: "/uploads/participants/alba.webp" },
        { name: "Klodi", image: "/uploads/participants/klodi.webp" },
        { name: "Bia", image: "/uploads/participants/bia.webp" },
        { name: "Hygerta", image: "/uploads/participants/hygerta.webp" },
        { name: "Nailiri", image: "/uploads/participants/nailiri.webp" },
        { name: "Toni", image: "/uploads/participants/toni.webp" },
        { name: "Getoari", image: "/uploads/participants/getoari.webp" },
        { name: "Dolce", image: "/uploads/participants/dolce.webp" },
        { name: "Edi", image: "/uploads/participants/edi.webp" },
        { name: "Arditi", image: "/uploads/participants/arditi.webp" },
    ];

    for (const p of participants) {
        await prisma.participant.create({
            data: p,
        });
    }

    // Create Admin User
    const adminEmail = "admin@bigbrother.com";
    const plainPassword = "Laptophp1!."; // Plain text password
    const adminUsername = "big_admin";

    const existingAdmin = await prisma.user.findFirst({
        where: {
            OR: [
                { email: adminEmail },
                { username: adminUsername }
            ]
        }
    });

    if (!existingAdmin) {
        console.log("Creating admin user...");
        try {
            // We need to dynamically import auth to avoid issues if it's not built yet or env vars missing
            const { auth } = await import("../lib/auth");

            const user = await auth.api.signUpEmail({
                body: {
                    email: adminEmail,
                    password: plainPassword,
                    name: "Admin User",
                    username: adminUsername,
                }
            });

            if (user) {
                // Update role to ADMIN
                // The user object returned might be the user or a response, depending on better-auth version
                // But we can just query by email to be safe and update
                await prisma.user.update({
                    where: { email: adminEmail },
                    data: { role: "ADMIN" }
                });
                console.log(`Admin user created: ${adminEmail} / ${plainPassword}`);
            }
        } catch (error) {
            console.error("Failed to create admin user:", error);
        }
    } else {
        console.log("Admin user already exists. Updating role to ADMIN if needed...");
        if (existingAdmin.role !== "ADMIN") {
            await prisma.user.update({
                where: { id: existingAdmin.id },
                data: { role: "ADMIN" }
            });
            console.log("Updated existing admin user role to ADMIN");
        }
    }

    console.log("Seeding complete");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
