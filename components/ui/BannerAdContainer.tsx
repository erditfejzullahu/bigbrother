"use client";

import { useEffect, useRef } from "react";

export default function BannerAdContainer({
    className = "my-4"
}: {
    className?: string
}) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Create the configuration script
        const configScript = document.createElement("script");
        configScript.type = "text/javascript";
        configScript.textContent = `
      atOptions = {
        'key' : 'a75c05da2ab772b03aa9895b63a04335',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
      };
    `;

        // Create the main script
        const mainScript = document.createElement("script");
        mainScript.type = "text/javascript";
        mainScript.src = "//jadeinvitelawsuit.com/a75c05da2ab772b03aa9895b63a04335/invoke.js";
        mainScript.async = true;

        // Append both scripts to the container
        containerRef.current.appendChild(configScript);
        containerRef.current.appendChild(mainScript);

        return () => {
            if (containerRef.current) {
                // Clean up both scripts
                if (containerRef.current.contains(configScript)) {
                    containerRef.current.removeChild(configScript);
                }
                if (containerRef.current.contains(mainScript)) {
                    containerRef.current.removeChild(mainScript);
                }
            }
        };
    }, []);

    return (
        <div ref={containerRef} className={`flex justify-center overflow-hidden ${className}`} />
    );
}