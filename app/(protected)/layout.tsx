"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const accepted = localStorage.getItem("disclaimer-accepted");
        if (accepted === "true") {
            setDisclaimerAccepted(true);
        } else {
            router.push("/disclaimer");
        }
        setLoading(false);
    }, [router]);

    if (loading) {
        return (
            <html lang="en">
                <body className="bg-zinc-950">
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-zinc-400">Loading...</div>
                    </div>
                </body>
            </html>
        );
    }

    if (!disclaimerAccepted) {
        return null;
    }

    return children;
}
