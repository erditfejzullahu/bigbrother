"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Hls from "hls.js";

import AdContainer from "@/components/AdContainer";

export default function VideoPlayer() {
    const channels = useMemo(() => [
        { id: "bbvks-1-1", name: "BBVK 1-S1" },
        { id: "bbvks-1-2", name: "BBVK 1-S2" },
        { id: "bbvks-2-1", name: "BBVK 2-S1" },
        { id: "bbvks-2-2", name: "BBVK 2-S2" },
    ], []);

    const [activeChannel, setActiveChannel] = useState(channels[0]);
    const [streamUrl, setStreamUrl] = useState<string>("");
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<Hls | null>(null);



    // Function to fetch fresh stream URL
    const fetchStreamUrl = useCallback(() => {
        fetch(`/api/stream?channel=${activeChannel.id}`)
            .then(res => res.json())
            .then(data => {
                if (data.url) {
                    setStreamUrl(data.url);
                }
            })
            .catch(err => console.error("Failed to load stream", err));
    }, [activeChannel.id]);

    useEffect(() => {
        fetchStreamUrl();
    }, [fetchStreamUrl]);

    useEffect(() => {
        if (!streamUrl || !videoRef.current) return;

        const video = videoRef.current;

        // HLS stream handling
        if (Hls.isSupported()) {
            // Destroy previous HLS instance if exists
            if (hlsRef.current) {
                hlsRef.current.destroy();
            }

            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: 90,
            });

            hls.loadSource(streamUrl);
            hls.attachMedia(video);

            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video.play().catch((err) => console.log("Autoplay prevented:", err));
            });

            hls.on(Hls.Events.ERROR, (event, data) => {
                if (data.fatal) {
                    switch (data.type) {
                        case Hls.ErrorTypes.NETWORK_ERROR:
                            console.error("Network error, trying to recover...", data);

                            // Check if it's a 403 error (token expired)
                            if (data.response?.code === 403) {
                                console.log("Token expired, fetching fresh stream URL...");
                                fetchStreamUrl();
                            } else {
                                hls.startLoad();
                            }
                            break;
                        case Hls.ErrorTypes.MEDIA_ERROR:
                            console.error("Media error, trying to recover...");
                            hls.recoverMediaError();
                            break;
                        default:
                            console.error("Fatal error, cannot recover");
                            hls.destroy();
                            break;
                    }
                }
            });

            hlsRef.current = hls;
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
            // Native HLS support (Safari)
            video.src = streamUrl;
            video.play().catch((err) => console.log("Autoplay prevented:", err));
        }

        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
                hlsRef.current = null;
            }
        };
    }, [streamUrl, fetchStreamUrl]);

    return (
        <div className="flex flex-col flex-1 bg-zinc-950 text-zinc-100">
            {/* Channel Selector - Responsive with horizontal scroll on mobile */}
            <div className="flex gap-2 p-2 sm:p-4 bg-zinc-900 border-b border-zinc-800 overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-900">
                {channels.map((channel) => (
                    <button
                        key={channel.id}
                        onClick={() => setActiveChannel(channel)}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${activeChannel.id === channel.id
                            ? "bg-blue-600 text-white"
                            : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                            }`}
                    >
                        {channel.name}
                    </button>
                ))}
            </div>

            <AdContainer className="bg-zinc-900 border-b border-zinc-800 py-1" />

            {/* Video Container - Responsive aspect ratio */}
            <div className="flex-1 relative bg-black">
                <video
                    ref={videoRef}
                    id="main-video"
                    controls
                    autoPlay
                    muted={false}
                    playsInline
                    className="w-full h-full object-contain"
                />
                {/* Live Badge - Responsive positioning */}
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs sm:text-sm text-white/90 flex items-center gap-1.5 shadow-lg">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full animate-pulse"></span>
                    <span className="font-medium">LIVE</span>
                    <span className="hidden sm:inline">• {activeChannel.name}</span>
                </div>
            </div>
        </div>
    );
}
