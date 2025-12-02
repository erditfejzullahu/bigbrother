import VideoPlayer from "@/components/VideoPlayer";
import ChatWithToggle from "@/components/ChatWithToggle";
import Voting from "@/components/Voting";
import DonateButton from "@/components/DonateButton";
import { getDayOfSeason } from "@/lib/utils";
import Link from "next/link";
import { Metadata } from "next";
import PWAPrompt from "@/components/PWAPrompt";

export const metadata: Metadata = {
  title: "Transmetim Live - Big Brother VIP Kosovë & Shqipëri",
  description: "Shikoni Big Brother VIP live 24/7. Votoni për konkurrentët tuaj të preferuar dhe bashkohuni në bisedë.",
};

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-zinc-950 text-zinc-100">
      <div className="flex-1 flex flex-col min-w-0 order-1">
        {/* Header - Responsive */}
        <header className="h-12 sm:h-14 border-b border-zinc-800 flex items-center px-3 sm:px-6 justify-between bg-zinc-900 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-10 h-7 sm:w-14 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xs sm:text-base">BBVK</div>
            <h1 className="font-bold text-base sm:text-lg tracking-tight">BigBrother</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/warp"
              className="px-2 py-1 sm:px-3 sm:py-1.5 bg-amber-600 hover:bg-amber-700 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap flex items-center gap-1"
              title="Udhëzues për hyrje nëse faqja është e bllokuar"
            >
              <span className="hidden sm:inline">🔒</span>
              <span className="max-[405px]:hidden">Faqja e Bllokuar?</span>
              <span className="hidden max-[405px]:inline">🔒?</span>
            </Link>
            <DonateButton className="text-xs sm:text-sm" />
            <div className="text-xs sm:text-sm text-zinc-400 hidden xs:block">
              Dita {getDayOfSeason()}
            </div>
          </div>
        </header>

        {/* Main Content - Responsive */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          <div className="w-full flex-1 bg-black">
            <VideoPlayer />
          </div>
          <div className="border-t border-zinc-800">
            <Voting />
          </div>
        </div>
      </div>

      {/* Chat - Hidden on mobile by default, toggleable */}
      <ChatWithToggle />

      <PWAPrompt />
    </div>
  );
}
