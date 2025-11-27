import { Metadata } from "next";

export const metadata: Metadata = {
    title: "WARP Setup Guide - Access Big Brother VIP",
    description: "Step-by-step guide to install Cloudflare WARP to access Big Brother VIP if the site is blocked in your region.",
};

export default function WarpLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
