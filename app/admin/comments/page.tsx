"use client";

import { useState, useEffect } from "react";
import { Trash2, MessageSquare } from "lucide-react";

interface Comment {
    id: string;
    content: string;
    createdAt: string;
    user: {
        name: string | null;
        username: string;
        image: string | null;
    };
    participant: {
        name: string;
    };
}

export default function CommentsPage() {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComments();
    }, []);

    const fetchComments = async () => {
        try {
            const res = await fetch("/api/admin/comments");
            if (res.ok) {
                const data = await res.json();
                setComments(data);
            }
        } catch (error) {
            console.error("Failed to fetch comments", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this comment?")) return;

        try {
            const res = await fetch(`/api/admin/comments/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setComments(comments.filter(c => c.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete comment", error);
        }
    };

    if (loading) return <div>Loading comments...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Comments Moderation</h1>
            <p className="text-zinc-400 mb-6">Showing recent comments (max 50)</p>

            <div className="space-y-4">
                {comments.map((comment) => (
                    <div key={comment.id} className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 flex gap-4">
                        <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
                                {comment.user.image ? (
                                    <img src={comment.user.image} alt={comment.user.username} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-500">
                                        <MessageSquare className="w-5 h-5" />
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-white">{comment.user.name || comment.user.username}</span>
                                <span className="text-zinc-500 text-sm">@{comment.user.username}</span>
                                <span className="text-zinc-600 text-xs">• {new Date(comment.createdAt).toLocaleString()}</span>
                            </div>
                            <div className="text-zinc-300 mb-2">{comment.content}</div>
                            <div className="text-xs text-blue-400">
                                on participant: <span className="font-semibold">{comment.participant.name}</span>
                            </div>
                        </div>
                        <div>
                            <button
                                onClick={() => handleDelete(comment.id)}
                                className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-400 transition-colors"
                                title="Delete Comment"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {comments.length === 0 && (
                    <div className="text-center py-12 text-zinc-500">
                        No comments found.
                    </div>
                )}
            </div>
        </div>
    );
}
