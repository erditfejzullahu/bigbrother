"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

interface CustomDialogProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    message: string;
}

export default function CustomDialog({ isOpen, onClose, title, message }: CustomDialogProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            const timer = setTimeout(() => setIsVisible(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-100 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"
                }`}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Dialog Content */}
            <div
                className={`relative bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all duration-300 ${isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
                    }`}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {title && (
                    <h3 className="text-xl font-bold text-zinc-100 mb-2 pr-8">
                        {title}
                    </h3>
                )}

                <p className="text-zinc-300 leading-relaxed">
                    {message}
                </p>

                <div className="mt-6 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                        OK
                    </button>
                </div>
            </div>
        </div>
    );
}
