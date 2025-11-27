import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getDayOfSeason() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 17);

    // Reset hours to ensure consistent day calculation
    start.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);

    const diffTime = now.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // If today is the 17th, diffDays is 0, so we return 1.
    // If today is 18th, diffDays is 1, so we return 2.
    return diffDays + 1;
}
