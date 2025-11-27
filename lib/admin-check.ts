import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function checkAdmin() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session || !session.user) {
        return false;
    }

    // @ts-ignore - role is added via additionalFields but TS might not know yet
    return session.user.role === "ADMIN";
}
