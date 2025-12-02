import { Coffee } from "lucide-react";

export default function DonateButton({ className = "" }: { className?: string }) {
    return (
        <a
            href="https://ko-fi.com/armendos"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all hover:scale-105 shadow-lg ${className}`}
        >
            <Coffee className="w-4 h-4" />
            <span className="max-[325px]:hidden">Mbështet ❤️</span>
        </a>
    );
}
