"use client";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { authClient } from "@/lib/auth-client";
import { Send, User as UserIcon, Smile, Camera, X, ChevronDown, Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { Theme } from "emoji-picker-react";
import DonateButton from "./DonateButton";
import { useDialog } from "@/context/DialogContext";

const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

type Message = {
    id: string;
    content: string;
    userId: string;
    user?: {
        username: string | null;
        image: string | null;
    };
    createdAt: string;
};

type User = {
    id: string;
    name: string | null;
    username: string | null;
    image: string | null;
};

interface ChatProps {
    isOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
}

export default function Chat({ isOpen: externalIsOpen, onOpenChange }: ChatProps = {}) {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [showMentions, setShowMentions] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [mentionSearch, setMentionSearch] = useState("");
    const [cursorPosition, setCursorPosition] = useState(0);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [showProfileUpload, setShowProfileUpload] = useState(false);
    const [uploadingProfile, setUploadingProfile] = useState(false);
    const [selectedColor, setSelectedColor] = useState("#3b82f6");
    const [savingColor, setSavingColor] = useState(false);
    const [showScrollButton, setShowScrollButton] = useState(false);
    const [internalIsOpen, setInternalIsOpen] = useState(false); // Start closed on mobile by default

    // Use external control if provided, otherwise use internal state
    const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
    const setIsOpen = useCallback((value: boolean | ((prev: boolean) => boolean)) => {
        const newValue = typeof value === 'function' ? value(isOpen) : value;
        if (externalIsOpen === undefined) {
            setInternalIsOpen(newValue);
        }
        onOpenChange?.(newValue);
    }, [externalIsOpen, isOpen, onOpenChange]);

    const session = authClient.useSession();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const profileInputRef = useRef<HTMLInputElement>(null);
    const { showAlert } = useDialog();

    // Limit messages to last 30 - memoized to avoid recalculation
    const displayedMessages = useMemo(() => messages.slice(-50), [messages]);

    // Preset colors
    const presetColors = [
        "#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6",
        "#ec4899", "#06b6d4", "#84cc16", "#f97316", "#6366f1",
    ];

    useEffect(() => {
        // Fetch users for mentions
        fetch("/api/users")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setUsers(data);
                }
            })
            .catch((err) => console.error("Failed to load users", err));

        // Fetch initial messages
        fetch("/api/messages")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setMessages(data);
                }
            })
            .catch((err) => console.error("Failed to load messages", err));

        const newSocket = io({
            path: "/socket.io",
        });

        newSocket.on("connect", () => {
            console.log("Connected to chat server");
        });

        newSocket.on("message", (message: Message) => {
            setMessages((prev) => [...prev, message]);
        });

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };
    }, []);

    useEffect(() => {
        // Load user's current color
        if (session.data?.user) {
            const userColor = (session.data.user as any).usernameColor || "#3b82f6";
            setSelectedColor(userColor);
        }
    }, [session.data?.user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        const container = messagesContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const { scrollTop, scrollHeight, clientHeight } = container;
            const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
            setShowScrollButton(!isNearBottom);
        };

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const position = e.target.selectionStart || 0;
        setInput(value);
        setCursorPosition(position);

        // Check for @ mention
        const lastAtIndex = value.lastIndexOf("@", position - 1);
        if (lastAtIndex !== -1) {
            const textAfterAt = value.substring(lastAtIndex + 1, position);
            if (!textAfterAt.includes(" ")) {
                setMentionSearch(textAfterAt);
                setShowMentions(true);
            } else {
                setShowMentions(false);
            }
        } else {
            setShowMentions(false);
        }
    };

    const insertMention = (user: User) => {
        const lastAtIndex = input.lastIndexOf("@", cursorPosition - 1);
        const beforeMention = input.substring(0, lastAtIndex);
        const afterMention = input.substring(cursorPosition);
        const mention = `@${user.username || user.name} `;
        setInput(beforeMention + mention + afterMention);
        setShowMentions(false);
        inputRef.current?.focus();
    };

    const onEmojiClick = (emojiData: any) => {
        setInput((prev) => prev + emojiData.emoji);
        setShowEmojiPicker(false);
        inputRef.current?.focus();
    };

    const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Client-side validation
        const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
        if (!validTypes.includes(file.type)) {
            showAlert("Vetëm JPEG, PNG, GIF, dhe WebP janë të lejuara");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showAlert("Madhësia e skedarit nuk duhet të kalojë 5MB");
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload
        setUploadingImage(true);
        try {
            const formData = new FormData();
            formData.append("image", file);
            formData.append("type", "chat");

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || "Upload failed");
            }

            const data = await response.json();
            console.log("Upload response:", data);

            // Don't send immediately - just store the URL
            // The user can add text and then send, or send immediately
            // We'll modify sendMessage to include the imageUrl

            // Actually, let's send it immediately with the image
            if (socket && session.data?.user && data.url) {
                const messageData = {
                    content: input.trim() || "", // Empty string if no text, just show image
                    userId: session.data.user.id,
                    imageUrl: data.url,
                };
                console.log("Sending message with image:", messageData);
                socket.emit("message", messageData);
                setInput("");
                setImagePreview(null);
            }
        } catch (error: any) {
            console.error("Upload error:", error);
            showAlert(error.message || "Dështoi ngarkimi i imazhit");
            setImagePreview(null);
        } finally {
            setUploadingImage(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    const handleProfileImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Client-side validation
        const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
        if (!validTypes.includes(file.type)) {
            showAlert("Vetëm JPEG, PNG, GIF, dhe WebP janë të lejuara");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showAlert("Madhësia e skedarit nuk duhet të kalojë 5MB");
            return;
        }

        setUploadingProfile(true);
        try {
            const formData = new FormData();
            formData.append("image", file);
            formData.append("type", "profile");

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || "Upload failed");
            }

            // Reload to get updated profile image
            window.location.reload();
        } catch (error: any) {
            showAlert(error.message || "Dështoi ngarkimi i imazhit");
        } finally {
            setUploadingProfile(false);
            setShowProfileUpload(false);
            if (profileInputRef.current) {
                profileInputRef.current.value = "";
            }
        }
    };

    const handleColorChange = async (color: string) => {
        setSelectedColor(color);
        setSavingColor(true);
        try {
            const response = await fetch("/api/user/color", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ color }),
            });

            if (!response.ok) {
                throw new Error("Failed to update color");
            }

            // Reload to update color in messages
            setTimeout(() => window.location.reload(), 500);
        } catch (error) {
            showAlert("Dështoi ndryshimi i ngjyrës");
        } finally {
            setSavingColor(false);
        }
    };

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if ((!input.trim() && !imagePreview) || !socket || !session.data?.user) return;

        socket.emit("message", {
            content: input,
            userId: session.data.user.id,
        });

        setInput("");
        setShowEmojiPicker(false);
        setImagePreview(null);
    };

    const filteredUsers = users.filter(
        (user) =>
            (user.username?.toLowerCase().includes(mentionSearch.toLowerCase()) ||
                user.name?.toLowerCase().includes(mentionSearch.toLowerCase())) &&
            user.id !== session.data?.user?.id
    );

    const renderMessageContent = (content: string) => {
        const mentionRegex = /@(\w+)/g;
        const parts = content.split(mentionRegex);

        return parts.map((part, i) => {
            if (i % 2 === 1) {
                return (
                    <span key={i} className="text-blue-400 font-medium">
                        @{part}
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <div className={`flex flex-col h-full bg-zinc-900 border-l border-r border-zinc-800 transition-all duration-300 ${isOpen ? "w-full sm:w-80 md:w-96 lg:w-80 xl:w-96" : "w-0 lg:w-14"
            } ${isOpen ? "fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto" : "hidden lg:flex"}`}>
            {isOpen ? (
                <>
                    <div className="p-3 sm:p-4 border-b border-zinc-800 bg-zinc-900 shrink-0">
                        <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <h2 className="text-base sm:text-lg font-black text-zinc-100 uppercase">Komuniteti ❤️</h2>
                            <div className="flex items-center gap-2">
                                {session.data?.user && (
                                    <button
                                        onClick={() => setShowProfileUpload(true)}
                                        className="flex items-center gap-2 hover:bg-zinc-800 px-1.5 sm:px-2 py-1 rounded-md transition-colors"
                                        title="Ndrysho foton e profilit"
                                    >
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-zinc-700 flex items-center justify-center overflow-hidden border-2 border-zinc-600">
                                            {session.data.user.image ? (
                                                <img src={session.data.user.image} alt="Profile" className="w-full h-full object-cover" />
                                            ) : (
                                                <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400" />
                                            )}
                                        </div>
                                    </button>
                                )}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1.5 sm:p-2 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-zinc-200 transition-colors"
                                    aria-label="Mbyll bisedën"
                                >
                                    <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                            </div>
                        </div>
                        <DonateButton className="w-full justify-center text-[10px] sm:text-xs py-1 sm:py-1.5" />
                    </div>

                    {/* Profile Upload Modal */}
                    {showProfileUpload && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowProfileUpload(false)}>
                            <div className="bg-zinc-800 p-6 rounded-lg border border-zinc-700 max-w-sm w-full mx-4" onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-zinc-100">Ndrysho Foton e Profilit</h3>
                                    <button onClick={() => setShowProfileUpload(false)} className="text-zinc-400 hover:text-zinc-200">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-32 h-32 rounded-full bg-zinc-700 flex items-center justify-center overflow-hidden border-4 border-zinc-600">
                                        {session.data?.user?.image ? (
                                            <img src={session.data.user.image} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <Camera className="w-12 h-12 text-zinc-500" />
                                        )}
                                    </div>

                                    <input
                                        ref={profileInputRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/gif,image/webp"
                                        onChange={handleProfileImageSelect}
                                        disabled={uploadingProfile}
                                        className="hidden"
                                    />

                                    <button
                                        onClick={() => profileInputRef.current?.click()}
                                        disabled={uploadingProfile}
                                        className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {uploadingProfile ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                Duke ngarkuar...
                                            </>
                                        ) : (
                                            <>
                                                <Camera className="w-4 h-4" />
                                                Zgjidh Imazh
                                            </>
                                        )}
                                    </button>

                                    <div className="w-full border-t border-zinc-700 pt-4">
                                        <h4 className="text-sm font-medium text-zinc-200 mb-3">Ngjyra</h4>
                                        <div className="grid grid-cols-5 gap-2 mb-3">
                                            {presetColors.map((color) => (
                                                <button
                                                    key={color}
                                                    onClick={() => handleColorChange(color)}
                                                    disabled={savingColor}
                                                    className={`w-10 h-10 cursor-pointer rounded-full border-2 transition-all ${selectedColor === color
                                                        ? "border-white scale-110"
                                                        : "border-zinc-600 hover:scale-105"
                                                        }`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                        <div className="flex gap-2 items-center">
                                            <input
                                                type="color"
                                                value={selectedColor}
                                                onChange={(e) => handleColorChange(e.target.value)}
                                                disabled={savingColor}
                                                className="w-12 h-10 rounded cursor-pointer disabled:opacity-50"
                                            />
                                            <span className="text-xs text-zinc-400">Zgjidh ngjyrë të personalizuar</span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-zinc-400 text-center">
                                        JPEG, PNG, GIF, WebP (Max 5MB)
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2 relative">
                        {displayedMessages.map((msg, i) => {
                            const isOwnMessage = session.data?.user?.id === msg.userId;
                            return (
                                <div key={i} className="flex gap-2 items-center pb-2 border-b border-zinc-800">
                                    {msg.user?.image && <div
                                        className={`w-8 h-8 rounded-full mb-auto bg-zinc-700 flex items-center justify-center overflow-hidden shrink-0 ${isOwnMessage ? 'cursor-pointer hover:ring-2 hover:ring-blue-500' : ''}`}
                                        onClick={() => isOwnMessage && setShowProfileUpload(true)}
                                        title={isOwnMessage ? "Kliko për të ndryshuar foton e profilit" : "Kliko për të parë profilin"}
                                    >
                                        {msg.user?.image ? (
                                            <img src={msg.user.image} alt={msg.user.username || "User"} className="w-full h-full object-cover" />
                                        ) : (
                                            <UserIcon className="w-4 h-4 text-zinc-400" />
                                        )}
                                    </div>}
                                    <div>
                                        <div className="flex items-baseline gap-1">
                                            <span
                                                className="text-sm font-bold"
                                                style={{ color: (msg.user as any)?.usernameColor || "#3b82f6" }}
                                            >
                                                {msg.user?.username || "Anonymous"}:
                                            </span>
                                            {msg.content && (
                                                <p className="text-sm text-zinc-400 mt-0.5 break-all">
                                                    {renderMessageContent(msg.content)}
                                                </p>
                                            )}
                                        </div>
                                        {(msg as any).imageUrl && (
                                            <div className="mt-2 max-w-xs">
                                                <img
                                                    src={(msg as any).imageUrl}
                                                    alt="Chat image"
                                                    className="rounded-lg w-full h-auto max-h-[80px] object-fit cursor-pointer hover:opacity-90 transition-opacity border border-zinc-700"
                                                    onClick={() => window.open((msg as any).imageUrl, "_blank")}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Scroll to bottom button */}
                        {showScrollButton && (
                            <button
                                onClick={scrollToBottom}
                                className="fixed bottom-24 right-8 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all z-10"
                                title="Shko në fund"
                            >
                                <ChevronDown className="w-5 h-5" />
                            </button>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t border-zinc-800 bg-zinc-900">
                        {session.data?.user ? (
                            <div className="relative">
                                {showMentions && filteredUsers.length > 0 && (
                                    <div className="absolute bottom-full left-0 mb-2 w-full bg-zinc-800 border border-zinc-700 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                        {filteredUsers.slice(0, 5).map((user) => (
                                            <button
                                                key={user.id}
                                                onClick={() => insertMention(user)}
                                                className="w-full px-3 py-2 hover:bg-zinc-700 flex items-center gap-2 text-left"
                                            >
                                                <div className="w-6 h-6 rounded-full bg-zinc-600 flex items-center justify-center overflow-hidden">
                                                    {user.image ? (
                                                        <img src={user.image} alt={user.username || ""} />
                                                    ) : (
                                                        <UserIcon className="w-3 h-3 text-zinc-400" />
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="text-sm text-zinc-200">{user.username}</div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                                {showEmojiPicker && (
                                    <div className="absolute bottom-full right-0 mb-2">
                                        <EmojiPicker onEmojiClick={onEmojiClick} theme={Theme.DARK} />
                                    </div>
                                )}
                                {imagePreview && (
                                    <div className="absolute bottom-full left-0 mb-2 bg-zinc-800 p-2 rounded-lg border border-zinc-700">
                                        <div className="relative">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="max-w-xs max-h-32 rounded"
                                            />
                                            <button
                                                onClick={() => {
                                                    setImagePreview(null);
                                                    if (fileInputRef.current) {
                                                        fileInputRef.current.value = "";
                                                    }
                                                }}
                                                className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                                <form onSubmit={sendMessage} className="flex flex-1 gap-2 relative justify-center items-center">
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={input}
                                        onChange={handleInputChange}
                                        placeholder="Shkruaj një mesazh... (përdor @ për të përmendur)"
                                        className="w-full pr-[100px] bg-zinc-800 border-zinc-700 text-zinc-100 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                                    />
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/gif,image/webp"
                                        onChange={handleImageSelect}
                                        disabled={uploadingImage}
                                        className="hidden"
                                    />
                                    <div className="flex flex-row items-center absolute right-0.5 bottom-0 gap-1 top-0">
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={uploadingImage}
                                            className="bg-zinc-800 cursor-pointer text-zinc-400 p-2 rounded-md hover:bg-zinc-700 hover:text-zinc-300 disabled:opacity-50"
                                            title="Ngarko imazh"
                                        >
                                            {uploadingImage ? (
                                                <div className="w-4 h-4 border-2 border-zinc-400 border-t-transparent rounded-full animate-spin" />
                                            ) : (
                                                <Camera className="w-4 h-4" />
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                            className="bg-zinc-800 cursor-pointer text-zinc-400 p-2 rounded-md hover:bg-zinc-700 hover:text-zinc-300"
                                        >
                                            <Smile className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={(!input.trim() && !imagePreview) || uploadingImage}
                                            className="bg-blue-600 cursor-pointer text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Send className="w-4 h-4" />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        ) : (
                            <div className="text-center">
                                <p className="text-sm text-zinc-500 mb-2">Kyçu për të biseduar</p>
                                <a
                                    href="/sign-in"
                                    className="text-sm text-blue-400 hover:underline"
                                >
                                    Kyçu
                                </a>
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="hidden lg:flex flex-col items-center pt-4 gap-4">
                    <button
                        onClick={() => setIsOpen(true)}
                        className="p-2 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-zinc-200 transition-colors"
                        aria-label="Hap bisedën"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <div style={{ writingMode: 'vertical-rl' }} className="text-zinc-500 font-black tracking-widest uppercase text-xs select-none">
                        Komuniteti ❤️
                    </div>
                </div>
            )}
        </div>
    );
}
