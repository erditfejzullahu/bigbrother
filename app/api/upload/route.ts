import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import sharp from "sharp";
import { headers } from "next/headers";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import crypto from "crypto";
import { rateLimit } from "@/lib/rate-limit";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];
const MAX_WIDTH = 100;
const MAX_HEIGHT = 100;

async function validateAndProcessImage(buffer: Buffer, isGif: boolean) {
    // Validate file size
    if (buffer.length > MAX_FILE_SIZE) {
        throw new Error("File size exceeds 5MB");
    }

    // Validate image with sharp
    const metadata = await sharp(buffer).metadata();
    if (!metadata.format || !["jpeg", "png", "gif", "webp"].includes(metadata.format)) {
        throw new Error("Invalid image format");
    }

    // For GIFs, preserve animation
    if (isGif && metadata.format === "gif") {
        const processed = await sharp(buffer, { animated: true })
            .resize(MAX_WIDTH, MAX_HEIGHT, {
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({ quality: 60, effort: 6 })
            .toBuffer();

        return processed;
    }

    // For static images, convert to WebP with high compression
    const processed = await sharp(buffer)
        .resize(MAX_WIDTH, MAX_HEIGHT, {
            fit: "inside",
            withoutEnlargement: true,
        })
        .webp({ quality: 60, effort: 6, lossless: false })
        .toBuffer();

    return processed;
}

export async function POST(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // Rate limit: 10 uploads per hour
    const rateLimitResult = await rateLimit(request, {
        maxRequests: 10,
        windowSeconds: 3600,
        identifier: () => session.user.id,
    });

    if (rateLimitResult) {
        return rateLimitResult;
    }

    try {
        const formData = await request.formData();
        const file = formData.get("image") as File;
        const type = formData.get("type") as string; // 'profile' or 'chat'

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json(
                { error: "Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed" },
                { status: 400 }
            );
        }

        // Convert file to buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Process image
        const isGif = file.type === "image/gif";
        const processedBuffer = await validateAndProcessImage(buffer, isGif);

        // Generate unique filename
        const hash = crypto.randomBytes(16).toString("hex");
        const filename = `${hash}.webp`;

        // Determine upload directory
        const uploadDir = type === "profile" ? "profiles" : type === "comment" ? "comments" : "chat";
        const uploadPath = join(process.cwd(), "public", "uploads", uploadDir);

        // Ensure directory exists
        await mkdir(uploadPath, { recursive: true });

        // Save file
        const filePath = join(uploadPath, filename);
        await writeFile(filePath, processedBuffer);

        // Generate public URL
        const publicUrl = `/uploads/${uploadDir}/${filename}`;

        // If profile image, update user record
        if (type === "profile") {
            await prisma.user.update({
                where: { id: session.user.id },
                data: { image: publicUrl },
            });
        }

        return NextResponse.json({
            success: true,
            url: publicUrl,
            size: processedBuffer.length,
        });
    } catch (error: any) {
        console.error("Upload error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to upload image" },
            { status: 500 }
        );
    }
}
