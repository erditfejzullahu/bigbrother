import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In - Big Brother VIP Live",
    description: "Sign in to vote for your favorite contestants and join the live chat.",
};

export default function SignInLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
