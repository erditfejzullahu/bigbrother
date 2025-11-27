import { checkAdmin } from "@/lib/admin-check";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Users, MessageSquare, UserCircle, LayoutDashboard, Home } from "lucide-react";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const isAdmin = await checkAdmin();

    if (!isAdmin) {
        redirect("/");
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-zinc-800 bg-zinc-900 flex flex-col">
                <div className="p-6 border-b border-zinc-800">
                    <h1 className="text-xl font-bold flex items-center gap-2">
                        <span className="bg-blue-600 px-2 py-1 rounded text-sm">ADMIN</span>
                        Panel
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link
                        href="/admin"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>

                    <Link
                        href="/admin/users"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
                    >
                        <Users className="w-5 h-5" />
                        Users
                    </Link>

                    <Link
                        href="/admin/participants"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
                    >
                        <UserCircle className="w-5 h-5" />
                        Participants
                    </Link>

                    <Link
                        href="/admin/comments"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-300 hover:text-white"
                    >
                        <MessageSquare className="w-5 h-5" />
                        Comments
                    </Link>
                </nav>

                <div className="p-4 border-t border-zinc-800">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                    >
                        <Home className="w-5 h-5" />
                        Back to App
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
