import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Udhëzues për Instalimin e WARP - Hyrje në Big Brother VIP",
    description: "Udhëzues hap pas hapi për të instaluar Cloudflare WARP për të hyrë në Big Brother VIP nëse faqja është e bllokuar në rajonin tuaj.",
};

export default function WarpLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
