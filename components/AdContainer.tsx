"use client";

import { useEffect, useRef } from "react";

export default function AdContainer({ className = "my-4" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const script = document.createElement("script");
        script.async = true;
        script.dataset.cfasync = "false";
        script.src = "//jadeinvitelawsuit.com/0baaf4d888eedb08bb413a33d84e58fd/invoke.js";

        containerRef.current.appendChild(script);

        return () => {
            if (containerRef.current && containerRef.current.contains(script)) {
                containerRef.current.removeChild(script);
            }
        };
    }, []);

    return (
        <div ref={containerRef} className={`flex justify-center overflow-hidden ${className}`}>
            <div id="container-0baaf4d888eedb08bb413a33d84e58fd"></div>
        </div>
    );
}
