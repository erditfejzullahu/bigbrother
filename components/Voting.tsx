"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { authClient } from "@/lib/auth-client";
import DonateButton from "./DonateButton";
import { ThumbsUp, Flower2, Heart, ThumbsDown, MessageCircle, Send, ChevronDown, ChevronUp, Smile, Image as ImageIcon, X } from "lucide-react";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import { useDialog } from "@/context/DialogContext";
import AdContainer from "./AdContainer";
import BannerAdContainer from "./ui/BannerAdContainer";
import Link from "next/link";

type VoteCounts = {
    LIKE: number;
    FLOWER: number;
    HEART: number;
    DISLIKE: number;
    total: number;
};

type Participant = {
    id: string;
    name: string;
    image: string | null;
    votes: VoteCounts;
};

type Comment = {
    id: string;
    content: string;
    imageUrl: string | null;
    createdAt: string;
    user: {
        username: string;
        image: string | null;
        usernameColor: string | null;
    };
};

type PaginationMeta = {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
    hasMore: boolean;
};

const VOTE_TYPES = [
    { type: "LIKE", icon: ThumbsUp, label: "Pëlqej", color: "text-blue-500", hoverColor: "hover:bg-blue-500/20" },
    { type: "FLOWER", icon: Flower2, label: "Lule", color: "text-pink-500", hoverColor: "hover:bg-pink-500/20" },
    { type: "HEART", icon: Heart, label: "Zemër", color: "text-red-500", hoverColor: "hover:bg-red-500/20" },
    { type: "DISLIKE", icon: ThumbsDown, label: "Nuk Pëlqej", color: "text-zinc-500", hoverColor: "hover:bg-zinc-700/20" },
] as const;

export default function Voting() {
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [loading, setLoading] = useState(false);
    const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());
    const [comments, setComments] = useState<Record<string, Comment[]>>({});
    const [commentsPagination, setCommentsPagination] = useState<Record<string, PaginationMeta>>({});
    const [commentsPage, setCommentsPage] = useState<Record<string, number>>({});
    const [newComment, setNewComment] = useState<Record<string, string>>({});
    const [loadingComments, setLoadingComments] = useState<Set<string>>(new Set());
    const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null);
    const [commentImage, setCommentImage] = useState<Record<string, string>>({});
    const [uploadingImage, setUploadingImage] = useState<Set<string>>(new Set());
    const fileInputRef = useRef<HTMLInputElement>(null);
    const session = authClient.useSession();
    const { showAlert } = useDialog();

    const fetchParticipants = useCallback(async () => {
        const res = await fetch("/api/vote");
        const data = await res.json();
        setParticipants(data);
    }, []);

    useEffect(() => {
        fetchParticipants();
        const interval = setInterval(fetchParticipants, 10000);
        return () => clearInterval(interval);
    }, [fetchParticipants]);

    const handleVote = useCallback(async (participantId: string, voteType: string) => {
        if (!session.data?.user) {
            showAlert("Ju lutem kyçuni për të votuar");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/vote", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ participantId, voteType }),
            });

            const data = await res.json();

            if (!res.ok) {
                showAlert(data.error || "Votimi dështoi");
            } else {
                await fetchParticipants();
            }
        } catch (e) {
            console.error("Vote error:", e);
            showAlert("Ndëodhi një gabim gjatë votimit");
        } finally {
            setLoading(false);
        }
    }, [session.data?.user, fetchParticipants]);

    const fetchComments = useCallback(async (participantId: string, page: number = 1) => {
        setLoadingComments(new Set(loadingComments).add(participantId));
        try {
            const res = await fetch(`/api/comments/${participantId}?page=${page}&limit=10`);
            const data = await res.json();
            setComments({ ...comments, [participantId]: data.comments });
            setCommentsPagination({ ...commentsPagination, [participantId]: data.pagination });
            setCommentsPage({ ...commentsPage, [participantId]: page });
        } catch (e) {
            console.error("Error fetching comments:", e);
        } finally {
            const newLoading = new Set(loadingComments);
            newLoading.delete(participantId);
            setLoadingComments(newLoading);
        }
    }, [comments, commentsPagination, commentsPage, loadingComments]);

    const toggleComments = useCallback(async (participantId: string) => {
        const newExpanded = new Set(expandedComments);
        if (newExpanded.has(participantId)) {
            newExpanded.delete(participantId);
            setExpandedComments(newExpanded);
        } else {
            newExpanded.add(participantId);
            setExpandedComments(newExpanded);

            // Fetch comments if not already loaded
            if (!comments[participantId]) {
                await fetchComments(participantId, 1);
            }
        }
    }, [expandedComments, comments, fetchComments]);

    const handleImageUpload = useCallback(async (participantId: string, file: File) => {
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith("image/")) {
            showAlert("Ju lutem ngarkoni vetëm imazhe");
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showAlert("Imazhi nuk mund të jetë më i madh se 5MB");
            return;
        }

        setUploadingImage(new Set(uploadingImage).add(participantId));

        const formData = new FormData();
        formData.append("image", file);
        formData.append("type", "comment");

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Upload failed");
            }

            setCommentImage({ ...commentImage, [participantId]: data.url });
        } catch (e) {
            console.error("Upload error:", e);
            showAlert("Ngarkimi i imazhit dështoi");
        } finally {
            const newUploading = new Set(uploadingImage);
            newUploading.delete(participantId);
            setUploadingImage(newUploading);
        }
    }, [uploadingImage, commentImage]);

    const handleCommentSubmit = useCallback(async (participantId: string) => {
        if (!session.data?.user) {
            showAlert("Ju lutem kyçuni për të komentuar");
            return;
        }

        const content = newComment[participantId]?.trim();
        const imageUrl = commentImage[participantId];

        if (!content && !imageUrl) return;

        try {
            const res = await fetch(`/api/comments/${participantId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ content, imageUrl }),
            });

            const data = await res.json();

            if (!res.ok) {
                showAlert(data.error || "Komentimi dështoi");
            } else {
                // Add new comment to the list
                setComments({
                    ...comments,
                    [participantId]: [data, ...(comments[participantId] || [])],
                });
                setNewComment({ ...newComment, [participantId]: "" });
                setCommentImage({ ...commentImage, [participantId]: "" });
                setShowEmojiPicker(null);
            }
        } catch (e) {
            console.error("Comment error:", e);
            showAlert("Ndëodhi një gabim gjatë komentimit");
        }
    }, [session.data?.user, newComment, comments, commentImage]);

    const onEmojiClick = (participantId: string, emojiData: EmojiClickData) => {
        setNewComment({
            ...newComment,
            [participantId]: (newComment[participantId] || "") + emojiData.emoji,
        });
    };

    const [searchQuery, setSearchQuery] = useState("");

    const filteredParticipants = useMemo(() => {
        if (!searchQuery.trim()) return participants;
        return participants.filter(p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [participants, searchQuery]);

    return (
        <div className="p-3 sm:p-6 bg-zinc-950">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-2">Voto për Konkurrentët</h2>
            <p className="text-xs sm:text-sm text-zinc-400 mb-4 sm:mb-6">
                Trego mbështetjen tënde për konkurrentët e preferuar! Mund të votosh një herë çdo 10 minuta
            </p>

            {/* Search Bar */}
            <div className="mb-6 relative">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Kërko konkurrentë..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 pl-10 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-600 transition-colors"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                </div>
            </div>

            {filteredParticipants.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-zinc-500">
                        {searchQuery ? "Nuk u gjetën konkurrentë me këtë emër" : "Nuk ka konkurrentë të disponueshëm"}
                    </p>
                </div>
            ) : (
                <div className="space-y-3 sm:space-y-4">
                    {filteredParticipants.map((participant) => (
                        <div key={participant.id}>
                            <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
                                {/* Participant Header */}
                                <div className="p-3 sm:p-4">
                                    <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                                        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-zinc-800 overflow-hidden shrink-0">
                                            {participant.image ? (
                                                <img src={participant.image} alt={participant.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xl sm:text-2xl font-bold text-zinc-600">
                                                    {participant.name[0]}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-base sm:text-lg font-semibold text-zinc-100 truncate">{participant.name}</h3>
                                            <p className="text-xs sm:text-sm text-zinc-400">{participant.votes.total} vota totale</p>
                                        </div>
                                    </div>

                                    {/* Vote Buttons - Responsive Grid */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 mb-3">
                                        {VOTE_TYPES.map(({ type, icon: Icon, label, color, hoverColor }) => (
                                            <button
                                                key={type}
                                                onClick={() => handleVote(participant.id, type)}
                                                disabled={loading || !session.data?.user}
                                                className={`flex flex-col items-center gap-0.5 sm:gap-1 p-2 sm:p-3 rounded-lg border border-zinc-800 ${hoverColor} transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 sm:hover:scale-105`}
                                            >
                                                <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${color}`} />
                                                <span className="text-[10px] sm:text-xs text-zinc-400">{label}</span>
                                                <span className={`text-xs sm:text-sm font-bold ${color}`}>
                                                    {participant.votes[type as keyof VoteCounts]}
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Comments Toggle - Responsive */}
                                    <button
                                        onClick={() => toggleComments(participant.id)}
                                        className="w-full flex items-center justify-between px-3 sm:px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors active:scale-98"
                                    >
                                        <div className="flex items-center gap-1.5 sm:gap-2">
                                            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            <span className="text-xs sm:text-sm">Komente</span>
                                            {comments[participant.id] && (
                                                <span className="text-[10px] sm:text-xs text-zinc-500">({comments[participant.id].length})</span>
                                            )}
                                        </div>
                                        {expandedComments.has(participant.id) ? (
                                            <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                        ) : (
                                            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                        )}
                                    </button>
                                </div>

                                {/* Comments Section - Responsive */}
                                {expandedComments.has(participant.id) && (
                                    <div className="border-t border-zinc-800 bg-zinc-900/50 p-3 sm:p-4">
                                        {/* Comment Input */}
                                        {session.data?.user && (
                                            <div className="mb-3 sm:mb-4 space-y-2">
                                                {commentImage[participant.id] && (
                                                    <div className="relative inline-block">
                                                        <img
                                                            src={commentImage[participant.id]}
                                                            alt="Preview"
                                                            className="h-20 w-auto rounded-lg object-cover border border-zinc-700"
                                                        />
                                                        <button
                                                            onClick={() => setCommentImage({ ...commentImage, [participant.id]: "" })}
                                                            className="absolute -top-2 -right-2 p-1 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                )}

                                                <div className="flex gap-1.5 sm:gap-2 relative">
                                                    <div className="flex-1 relative">
                                                        <input
                                                            type="text"
                                                            value={newComment[participant.id] || ""}
                                                            onChange={(e) => setNewComment({ ...newComment, [participant.id]: e.target.value })}
                                                            onKeyPress={(e) => e.key === "Enter" && handleCommentSubmit(participant.id)}
                                                            placeholder="Shkruaj një koment..."
                                                            maxLength={500}
                                                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 pr-16 sm:pr-20 bg-zinc-800 border border-zinc-700 rounded-lg text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                        />
                                                        <div className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 sm:gap-1">
                                                            <button
                                                                onClick={() => setShowEmojiPicker(showEmojiPicker === participant.id ? null : participant.id)}
                                                                className="p-1 sm:p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700 rounded-md transition-colors"
                                                            >
                                                                <Smile className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                                            </button>
                                                            <label className="p-1 sm:p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700 rounded-md transition-colors cursor-pointer">
                                                                <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                                                <input
                                                                    type="file"
                                                                    accept="image/*"
                                                                    className="hidden"
                                                                    onChange={(e) => {
                                                                        const file = e.target.files?.[0];
                                                                        if (file) handleImageUpload(participant.id, file);
                                                                    }}
                                                                    disabled={uploadingImage.has(participant.id)}
                                                                />
                                                            </label>
                                                        </div>

                                                        {showEmojiPicker === participant.id && (
                                                            <div className="absolute right-0 top-full mt-2 z-50">
                                                                <div className="fixed inset-0 z-40" onClick={() => setShowEmojiPicker(null)} />
                                                                <div className="relative z-50">
                                                                    <EmojiPicker
                                                                        onEmojiClick={(emoji) => onEmojiClick(participant.id, emoji)}
                                                                        theme={"dark" as any}
                                                                        width={280}
                                                                        height={350}
                                                                    />
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <button
                                                        onClick={() => handleCommentSubmit(participant.id)}
                                                        disabled={(!newComment[participant.id]?.trim() && !commentImage[participant.id]) || uploadingImage.has(participant.id)}
                                                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center min-w-10 sm:min-w-12"
                                                    >
                                                        {uploadingImage.has(participant.id) ? (
                                                            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        ) : (
                                                            <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Comments List */}
                                        {loadingComments.has(participant.id) ? (
                                            <div className="text-center py-4 text-zinc-500 text-sm">Duke ngarkuar komentet...</div>
                                        ) : comments[participant.id]?.length > 0 ? (
                                            <>
                                                <div className="space-y-3">
                                                    {comments[participant.id].map((comment) => (
                                                        <div key={comment.id} className="flex gap-3">
                                                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-zinc-700 flex items-center justify-center overflow-hidden border-2 border-zinc-600">
                                                                {comment.user.image ? (
                                                                    <img src={comment.user.image} alt={comment.user.username} className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <div className="w-full h-full flex items-center justify-center text-xs font-bold text-zinc-400">
                                                                        {comment.user.username[0].toUpperCase()}
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    <span
                                                                        className="text-sm font-medium"
                                                                        style={{ color: comment.user.usernameColor || "#3b82f6" }}
                                                                    >
                                                                        {comment.user.username}
                                                                    </span>
                                                                    <span className="text-xs text-zinc-500">
                                                                        {new Date(comment.createdAt).toLocaleString("sq-AL")}
                                                                    </span>
                                                                </div>
                                                                <p className="text-sm text-zinc-300 whitespace-pre-wrap">{comment.content}</p>
                                                                {comment.imageUrl && (
                                                                    <div className="mt-2">
                                                                        <img
                                                                            src={comment.imageUrl}
                                                                            alt="Comment attachment"
                                                                            className="max-h-48 rounded-lg border border-zinc-700 object-cover"
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Pagination Controls */}
                                                {commentsPagination[participant.id] && commentsPagination[participant.id].totalPages > 1 && (
                                                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-zinc-800">
                                                        <button
                                                            onClick={() => fetchComments(participant.id, (commentsPage[participant.id] || 1) - 1)}
                                                            disabled={!commentsPagination[participant.id] || commentsPage[participant.id] === 1 || loadingComments.has(participant.id)}
                                                            className="px-3 py-1.5 text-sm bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-800/50 disabled:cursor-not-allowed rounded transition-colors"
                                                        >
                                                            ← Mëparshme
                                                        </button>
                                                        <span className="text-xs text-zinc-500">
                                                            Faqja {commentsPage[participant.id] || 1} nga {commentsPagination[participant.id].totalPages}
                                                            {" "}({commentsPagination[participant.id].totalCount} komente)
                                                        </span>
                                                        <button
                                                            onClick={() => fetchComments(participant.id, (commentsPage[participant.id] || 1) + 1)}
                                                            disabled={!commentsPagination[participant.id]?.hasMore || loadingComments.has(participant.id)}
                                                            className="px-3 py-1.5 text-sm bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-800/50 disabled:cursor-not-allowed rounded transition-colors"
                                                        >
                                                            Tjetër →
                                                        </button>
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <div className="text-center py-4 text-zinc-500 text-sm">
                                                {session.data?.user ? "Bëhu i pari që komenton!" : "Kyçu për të komentuar"}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <BannerAdContainer />
                        </div>
                    ))}
                </div>
            )}

            {/* Donation Section */}
            <div className="mt-8 pt-6 border-t border-zinc-800">
                <div className="flex flex-col items-center gap-3 text-center">
                    <p className="text-sm text-zinc-400">
                        Të pëlqen platforma? Mbështet zhvillimin!
                    </p>
                    <DonateButton />
                    <Link
                        href="/warp"
                        className="px-2 py-1 sm:px-3 sm:py-1.5 bg-amber-600 hover:bg-amber-700 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-1"
                        title="Udhëzues për hyrje nëse faqja është e bllokuar"
                    >
                        <span className="hidden sm:inline">🔒</span>
                        <span className="max-[405px]:hidden">Mohim</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
