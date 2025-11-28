"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Hls from "hls.js";

// Declare Ezoic global types
declare global {
    interface Window {
        ezstandalone: any;
        ezRewardedAds: any;
    }
}

export default function VideoPlayer() {
    const channels = useMemo(() => [
        { id: "bbvks-1-1", name: "BBVK 1-S1" },
        { id: "bbvks-1-2", name: "BBVK 1-S2" },
        { id: "bbvks-2-1", name: "BBVK 2-S1" },
        { id: "bbvks-2-2", name: "BBVK 2-S2" },
    ], []);

    const [activeChannel, setActiveChannel] = useState(channels[0]);
    const [streamUrl, setStreamUrl] = useState<string>("");
    const [showRewardedAdGate, setShowRewardedAdGate] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<Hls | null>(null);

    // Initialize Ezoic Rewarded Ads
    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.ezstandalone = window.ezstandalone || { cmd: [] };
            window.ezRewardedAds = window.ezRewardedAds || { cmd: [] };

            window.ezstandalone.cmd.push(function () {
                // Initialize rewarded ads (optional: disable other ad types)
                window.ezstandalone.initRewardedAds({
                    anchor: false,
                    interstitial: false,
                    video: false,
                    sideRails: false
                });

                // Request the rewarded ad code
                window.ezstandalone.showAds(12);
            });
        }
    }, []);

    // Show rewarded ad immediately on page load and every 15 minutes
    useEffect(() => {
        // Show immediately on mount
        const showInitialAd = setTimeout(() => {
            setShowRewardedAdGate(true);
        }, 2000); // Small delay to ensure page is loaded

        // Show every 15 minutes
        const interval = setInterval(() => {
            setShowRewardedAdGate(true);
        }, 15 * 60 * 1000); // 15 minutes in milliseconds

        return () => {
            clearTimeout(showInitialAd);
            clearInterval(interval);
        };
    }, []);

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

    // Handle rewarded ad - close gate and let Ezoic handle the ad
    const handleWatchAd = () => {
        // Close the gate - Ezoic will show ads through their placeholders
        setShowRewardedAdGate(false);

        // Resume video playback
        if (videoRef.current) {
            videoRef.current.play();
        }

        // Log for debugging
        console.log('Rewarded ad gate closed - Ezoic ads will display');
    };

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

                {/* Rewarded Ad Gate Overlay */}
                {showRewardedAdGate && (
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 sm:p-8 max-w-md mx-4 text-center">
                            <div className="mb-6">
                                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Continue Watching</h3>
                                <p className="text-zinc-400 text-sm">
                                    Watch a short ad to continue enjoying the live stream
                                </p>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={handleWatchAd}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                                >
                                    Watch Ad to Continue
                                </button>
                                <button
                                    onClick={() => setShowRewardedAdGate(false)}
                                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium py-3 px-6 rounded-lg transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
