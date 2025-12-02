import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Kyçu - Big Brother VIP Live",
    description: "Kyçuni për të votuar për konkurrentët tuaj të preferuar dhe për t'u bashkuar në bisedën live.",
};

export default function SignInLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
