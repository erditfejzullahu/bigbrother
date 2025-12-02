"use client";

import { MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function ChatToggleButton({ onClick }: { onClick: () => void }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show button after a short delay to avoid flash on desktop
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <button
            onClick={onClick}
            className="lg:hidden fixed bottom-6 right-6 z-40 w-14 h-14 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Hap bisedën"
        >
            <MessageCircle className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
        </button>
    );
}
