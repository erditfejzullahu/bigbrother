import { NextRequest, NextResponse } from "next/server";

// In-memory store for rate limiting
// In production, use Redis or a database
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export interface RateLimitConfig {
    /**
     * Maximum number of requests allowed in the time window
     */
    maxRequests: number;

    /**
     * Time window in seconds
     */
    windowSeconds: number;

    /**
     * Custom identifier function (defaults to IP address)
     */
    identifier?: (request: NextRequest) => string;
}

/**
 * Rate limiter middleware
 * Returns null if allowed, or NextResponse with 429 if rate limited
 */
export async function rateLimit(
    request: NextRequest,
    config: RateLimitConfig
): Promise<NextResponse | null> {
    const { maxRequests, windowSeconds, identifier } = config;

    // Get identifier (IP address or custom)
    const key = identifier
        ? identifier(request)
        : getClientIdentifier(request);

    const now = Date.now();
    const windowMs = windowSeconds * 1000;

    // Get or create rate limit entry
    let entry = rateLimitStore.get(key);

    // Clean up expired entries periodically
    if (Math.random() < 0.01) {
        cleanupExpiredEntries();
    }

    // Reset if window has passed
    if (!entry || now > entry.resetTime) {
        entry = {
            count: 1,
            resetTime: now + windowMs,
        };
        rateLimitStore.set(key, entry);
        return null; // Allow request
    }

    // Increment counter
    entry.count++;

    // Check if limit exceeded
    if (entry.count > maxRequests) {
        const retryAfter = Math.ceil((entry.resetTime - now) / 1000);

        return NextResponse.json(
            {
                error: "Shumë kërkesa. Ju lutemi provoni përsëri më vonë.",
                retryAfter
            },
            {
                status: 429,
                headers: {
                    "Retry-After": retryAfter.toString(),
                    "X-RateLimit-Limit": maxRequests.toString(),
                    "X-RateLimit-Remaining": "0",
                    "X-RateLimit-Reset": new Date(entry.resetTime).toISOString(),
                }
            }
        );
    }

    // Update store
    rateLimitStore.set(key, entry);

    // Return null to allow request
    return null;
}

/**
 * Get client identifier from request
 */
function getClientIdentifier(request: NextRequest): string {
    // Try to get real IP from various headers
    const forwarded = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const cfConnectingIp = request.headers.get("cf-connecting-ip");

    if (forwarded) {
        return forwarded.split(",")[0].trim();
    }

    if (realIp) {
        return realIp;
    }

    if (cfConnectingIp) {
        return cfConnectingIp;
    }

    // Fallback to a generic identifier
    return "unknown";
}

/**
 * Clean up expired entries from the store
 */
function cleanupExpiredEntries() {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore.entries()) {
        if (now > entry.resetTime) {
            rateLimitStore.delete(key);
        }
    }
}

/**
 * Get rate limit headers for successful requests
 */
export function getRateLimitHeaders(
    request: NextRequest,
    config: RateLimitConfig
): Record<string, string> {
    const { maxRequests, identifier } = config;
    const key = identifier
        ? identifier(request)
        : getClientIdentifier(request);

    const entry = rateLimitStore.get(key);

    if (!entry) {
        return {
            "X-RateLimit-Limit": maxRequests.toString(),
            "X-RateLimit-Remaining": maxRequests.toString(),
        };
    }

    const remaining = Math.max(0, maxRequests - entry.count);

    return {
        "X-RateLimit-Limit": maxRequests.toString(),
        "X-RateLimit-Remaining": remaining.toString(),
        "X-RateLimit-Reset": new Date(entry.resetTime).toISOString(),
    };
}
