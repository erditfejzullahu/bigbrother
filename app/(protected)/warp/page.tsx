"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Smartphone, Monitor, Apple, Chrome } from "lucide-react";
import AdContainer from "@/components/AdContainer";

export default function WarpGuide() {
    const [activePlatform, setActivePlatform] = useState<string>("windows");

    const platforms = [
        { id: "windows", name: "Windows", icon: Monitor },
        { id: "android", name: "Android", icon: Smartphone },
        { id: "iphone", name: "iPhone/iPad", icon: Apple },
        { id: "mac", name: "macOS", icon: Apple },
        { id: "linux", name: "Linux", icon: Monitor },
    ];

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            {/* Header */}
            <header className="border-b border-zinc-800 bg-zinc-900 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span className="text-sm sm:text-base">Kthehu</span>
                        </Link>
                        <div className="flex-1">
                            <h1 className="text-xl sm:text-2xl font-bold">Udhëzime për Cloudflare WARP</h1>
                            <p className="text-sm text-zinc-400 mt-1">Hyrje e sigurt në rast bllokimi të faqes</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <AdContainer className="mb-8" />
                {/* Warning Banner */}
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 sm:p-6 mb-8">
                    <div className="flex gap-3">
                        <div className="shrink-0">
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                <span className="text-2xl">⚠️</span>
                            </div>
                        </div>
                        <div>
                            <h2 className="font-bold text-lg mb-2">Kur duhet të përdorni WARP?</h2>
                            <p className="text-zinc-300 text-sm sm:text-base">
                                Nëse faqja jonë është e bllokuar nga ofruesit e internetit në vendin tuaj,
                                instaloni Cloudflare WARP për të aksesuar faqen pa probleme. WARP është
                                një VPN falas dhe i shpejtë nga Cloudflare që ju ndihmon të anashkaloni
                                kufizimet e internetit.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Platform Selector */}
                <div className="mb-8">
                    <h2 className="text-lg font-semibold mb-4">Zgjidhni platformën tuaj:</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {platforms.map((platform) => {
                            const Icon = platform.icon;
                            return (
                                <button
                                    key={platform.id}
                                    onClick={() => setActivePlatform(platform.id)}
                                    className={`p-4 rounded-lg border-2 transition-all ${activePlatform === platform.id
                                        ? "border-blue-500 bg-blue-500/10"
                                        : "border-zinc-800 bg-zinc-900 hover:border-zinc-700"
                                        }`}
                                >
                                    <Icon className="w-8 h-8 mx-auto mb-2" />
                                    <div className="text-sm font-medium">{platform.name}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Instructions */}
                <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
                    {/* Windows */}
                    {activePlatform === "windows" && (
                        <div className="p-6 sm:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Monitor className="w-7 h-7 text-blue-500" />
                                Instalimi në Windows
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">1</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Shkarkoni WARP</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Klikoni butonin më poshtë për të shkarkuar Cloudflare WARP për Windows:
                                        </p>
                                        <a
                                            href="https://one.one.one.one/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
                                        >
                                            <Download className="w-5 h-5" />
                                            Shkarko për Windows
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">2</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Instaloni aplikacionin</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Hapni skedarin e shkarkuar (Cloudflare_WARP_Release.exe)</li>
                                            <li>Klikoni "Yes" nëse Windows ju pyet për leje</li>
                                            <li>Ndiqni hapat e instalimit (klikoni "Next" deri në fund)</li>
                                            <li>Prisni derisa instalimi të përfundojë</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">3</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Aktivizoni WARP</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Pas instalimit, ikona e WARP do të shfaqet në taskbar (afër orës)</li>
                                            <li>Klikoni ikonën e WARP (një re me numrin 1.1.1.1)</li>
                                            <li>Klikoni butonin e madh që thotë "Connect" ose "Lidhu"</li>
                                            <li>Prisni disa sekonda derisa të lidhet</li>
                                            <li>Kur të shihni "Connected", jeni gati!</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">✓</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Testoni lidhjen</h3>
                                        <p className="text-zinc-300">
                                            Tani mund të hapni faqen tonë në shfletuesin tuaj. WARP do të jetë aktiv
                                            dhe do të anashkalojë çdo bllokime. Për të çaktivizuar WARP, thjesht klikoni
                                            përsëri ikonën dhe zgjidhni "Disconnect".
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Android */}
                    {activePlatform === "android" && (
                        <div className="p-6 sm:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Smartphone className="w-7 h-7 text-green-500" />
                                Instalimi në Android
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">1</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Shkarkoni nga Google Play Store</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Hapni Google Play Store në telefonin tuaj dhe kërkoni "1.1.1.1" ose klikoni linkun më poshtë:
                                        </p>
                                        <a
                                            href="https://play.google.com/store/apps/details?id=com.cloudflare.onedotonedotonedotone"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition-colors"
                                        >
                                            <Download className="w-5 h-5" />
                                            Hap në Play Store
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">2</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Instaloni aplikacionin</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Klikoni "Install" ose "Instalo"</li>
                                            <li>Prisni derisa aplikacioni të shkarkohet dhe instalohet</li>
                                            <li>Klikoni "Open" ose "Hap" kur të përfundojë</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">3</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Konfiguroni WARP</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Në ekranin e parë, klikoni "Next" disa herë për të kaluar tutorialin</li>
                                            <li>Kur të shihni butonin e madh në mes, klikoni mbi të</li>
                                            <li>Android do të ju kërkojë leje për të krijuar një lidhje VPN - klikoni "OK"</li>
                                            <li>Prisni disa sekonda derisa të lidhet</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">4</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Aktivizoni WARP+</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Në aplikacion, klikoni ikonën e menusë (tre vija horizontale)</li>
                                            <li>Zgjidhni "Account" ose "Llogaria"</li>
                                            <li>Klikoni në butonin që thotë "WARP" dhe ndërroni në "WARP+"</li>
                                            <li>WARP+ është më i shpejtë dhe më i besueshëm</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">✓</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Testoni lidhjen</h3>
                                        <p className="text-zinc-300">
                                            Hapni shfletuesin tuaj (Chrome, Firefox, etj.) dhe vizitoni faqen tonë.
                                            WARP do të jetë aktiv në sfond. Për ta çaktivizuar, hapni aplikacionin
                                            dhe klikoni butonin përsëri.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* iPhone/iPad */}
                    {activePlatform === "iphone" && (
                        <div className="p-6 sm:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Apple className="w-7 h-7 text-zinc-300" />
                                Instalimi në iPhone/iPad
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">1</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Shkarkoni nga App Store</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Hapni App Store në iPhone ose iPad dhe kërkoni "1.1.1.1" ose klikoni linkun më poshtë:
                                        </p>
                                        <a
                                            href="https://apps.apple.com/us/app/1-1-1-1-faster-internet/id1423538627"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
                                        >
                                            <Download className="w-5 h-5" />
                                            Hap në App Store
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">2</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Instaloni aplikacionin</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Klikoni butonin "GET" ose "Merr"</li>
                                            <li>Përdorni Face ID, Touch ID ose fjalëkalimin tuaj për të konfirmuar</li>
                                            <li>Prisni derisa aplikacioni të shkarkohet dhe instalohet</li>
                                            <li>Klikoni "OPEN" ose "Hap" kur të përfundojë</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">3</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Konfiguroni WARP</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Në ekranin e mirëseardhjes, klikoni "Next" për të kaluar tutorialin</li>
                                            <li>Kur të shihni butonin e madh në qendër, prekni mbi të</li>
                                            <li>iOS do të ju kërkojë leje për të shtuar konfigurimin VPN - klikoni "Allow"</li>
                                            <li>Konfirmoni me Face ID, Touch ID ose fjalëkalimin tuaj</li>
                                            <li>Prisni disa sekonda derisa të lidhet</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">4</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Aktivizoni WARP+</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Në aplikacion, prekni ikonën e menusë (tre vija në qoshe)</li>
                                            <li>Zgjidhni "Account"</li>
                                            <li>Prekni butonin që thotë "WARP" dhe ndërroni në "WARP+"</li>
                                            <li>WARP+ ofron shpejtësi më të lartë dhe lidhje më të qëndrueshme</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">✓</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Testoni lidhjen</h3>
                                        <p className="text-zinc-300">
                                            Hapni Safari ose çdo shfletues tjetër dhe vizitoni faqen tonë. WARP do të
                                            punojë automatikisht në sfond. Për ta çaktivizuar, hapni aplikacionin 1.1.1.1
                                            dhe prekni butonin përsëri. Një ikonë VPN do të shfaqet në status bar kur WARP është aktiv.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* macOS */}
                    {activePlatform === "mac" && (
                        <div className="p-6 sm:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Apple className="w-7 h-7 text-zinc-300" />
                                Instalimi në macOS
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">1</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Shkarkoni WARP</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Klikoni butonin më poshtë për të shkarkuar Cloudflare WARP për macOS:
                                        </p>
                                        <a
                                            href="https://one.one.one.one/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
                                        >
                                            <Download className="w-5 h-5" />
                                            Shkarko për macOS
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">2</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Instaloni aplikacionin</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Hapni skedarin .pkg të shkarkuar</li>
                                            <li>Klikoni "Continue" për të filluar instalimin</li>
                                            <li>Lexoni dhe pranoni kushtet e përdorimit</li>
                                            <li>Klikoni "Install" dhe vendosni fjalëkalimin tuaj të Mac</li>
                                            <li>Prisni derisa instalimi të përfundojë</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">3</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Aktivizoni WARP</h3>
                                        <ul className="text-zinc-300 space-y-2 list-disc list-inside">
                                            <li>Pas instalimit, ikona e WARP do të shfaqet në menu bar (lart djathtas)</li>
                                            <li>Klikoni ikonën e WARP (një re me numrin 1.1.1.1)</li>
                                            <li>Klikoni butonin "Connect"</li>
                                            <li>macOS do të ju kërkojë leje për të konfiguruar VPN - klikoni "Allow"</li>
                                            <li>Vendosni fjalëkalimin tuaj nëse kërkohet</li>
                                            <li>Prisni derisa të lidhet (ikona do të ndryshojë ngjyrë)</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">✓</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Testoni lidhjen</h3>
                                        <p className="text-zinc-300">
                                            Hapni Safari, Chrome ose çdo shfletues tjetër dhe vizitoni faqen tonë.
                                            WARP do të jetë aktiv dhe do të anashkalojë bllokimet. Për ta çaktivizuar,
                                            klikoni ikonën në menu bar dhe zgjidhni "Disconnect".
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Linux */}
                    {activePlatform === "linux" && (
                        <div className="p-6 sm:p-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Monitor className="w-7 h-7 text-orange-500" />
                                Instalimi në Linux
                            </h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">1</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Instalimi përmes terminalit</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Për Ubuntu/Debian, hapni terminalin dhe ekzekutoni komandën e mëposhtme:
                                        </p>
                                        <div className="bg-zinc-950 border border-zinc-700 rounded p-4 font-mono text-sm overflow-x-auto">
                                            <code className="text-green-400">
                                                curl -fsSL https://pkg.cloudflareclient.com/pubkey.gpg | sudo gpg --yes --dearmor --output /usr/share/keyrings/cloudflare-warp-archive-keyring.gpg
                                                <br />
                                                echo "deb [signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/cloudflare-client.list
                                                <br />
                                                sudo apt-get update && sudo apt-get install cloudflare-warp
                                            </code>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">2</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Regjistroni WARP</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Pas instalimit, regjistroni shërbimin me komandën:
                                        </p>
                                        <div className="bg-zinc-950 border border-zinc-700 rounded p-4 font-mono text-sm">
                                            <code className="text-green-400">warp-cli register</code>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">3</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Aktivizoni WARP</h3>
                                        <p className="text-zinc-300 mb-3">
                                            Lidhuni me WARP duke përdorur komandën:
                                        </p>
                                        <div className="bg-zinc-950 border border-zinc-700 rounded p-4 font-mono text-sm">
                                            <code className="text-green-400">warp-cli connect</code>
                                        </div>
                                        <p className="text-zinc-300 mt-3">
                                            Për të kontrolluar statusin:
                                        </p>
                                        <div className="bg-zinc-950 border border-zinc-700 rounded p-4 font-mono text-sm mt-2">
                                            <code className="text-green-400">warp-cli status</code>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">4</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Komanda të tjera të dobishme</h3>
                                        <ul className="text-zinc-300 space-y-2">
                                            <li className="flex items-start gap-2">
                                                <span className="text-orange-500 font-mono">•</span>
                                                <div>
                                                    <code className="bg-zinc-950 px-2 py-1 rounded text-sm">warp-cli disconnect</code>
                                                    <span className="ml-2">- Çaktivizo WARP</span>
                                                </div>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-orange-500 font-mono">•</span>
                                                <div>
                                                    <code className="bg-zinc-950 px-2 py-1 rounded text-sm">warp-cli settings</code>
                                                    <span className="ml-2">- Shiko cilësimet</span>
                                                </div>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-orange-500 font-mono">•</span>
                                                <div>
                                                    <code className="bg-zinc-950 px-2 py-1 rounded text-sm">warp-cli mode warp</code>
                                                    <span className="ml-2">- Aktivizo WARP+ mode</span>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">✓</div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-2">Testoni lidhjen</h3>
                                        <p className="text-zinc-300">
                                            Hapni shfletuesin tuaj dhe vizitoni faqen tonë. WARP do të jetë aktiv në sfond.
                                            Për më shumë informacion, vizitoni{" "}
                                            <a
                                                href="https://developers.cloudflare.com/warp-client/get-started/linux/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-400 hover:text-blue-300 underline"
                                            >
                                                dokumentacionin zyrtar
                                            </a>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* FAQ Section */}
                <div className="mt-8 bg-zinc-900 rounded-lg border border-zinc-800 p-6 sm:p-8">
                    <h2 className="text-xl font-bold mb-6">Pyetje të shpeshta (FAQ)</h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">❓ A është WARP falas?</h3>
                            <p className="text-zinc-300">
                                Po, Cloudflare WARP është plotësisht falas. Ekziston edhe një version WARP+ që ofron
                                shpejtësi më të lartë, por versioni bazë është i mjaftueshëm për të aksesuar faqen tonë.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-2">❓ A është i sigurt WARP?</h3>
                            <p className="text-zinc-300">
                                Po, WARP është zhvilluar nga Cloudflare, një kompani e njohur dhe e besueshme në
                                fushën e sigurisë së internetit. Ai enkripton trafikun tuaj dhe e mban atë privat.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-2">❓ A do të ngadalësojë internetin tim?</h3>
                            <p className="text-zinc-300">
                                Jo, në shumicën e rasteve WARP mund të përmirësojë shpejtësinë e internetit tuaj.
                                Cloudflare ka një rrjet global të shpejtë që optimizon lidhjet tuaja.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-2">❓ A duhet ta lë WARP gjithmonë të aktivizuar?</h3>
                            <p className="text-zinc-300">
                                Jo, mund ta aktivizoni vetëm kur dëshironi të aksesoni faqen tonë. Megjithatë,
                                nuk ka problem nëse e lini të aktivizuar gjithmonë - ai nuk konsumon shumë bateri
                                dhe mund të përmirësojë privatësinë tuaj në internet.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-2">❓ Çfarë të bëj nëse WARP nuk funksionon?</h3>
                            <p className="text-zinc-300">
                                Provoni këto hapa:
                            </p>
                            <ul className="text-zinc-300 mt-2 space-y-1 list-disc list-inside ml-4">
                                <li>Çaktivizoni dhe riaktivizoni WARP</li>
                                <li>Mbyllni dhe rihapni aplikacionin</li>
                                <li>Restartoni pajisjen tuaj</li>
                                <li>Çinstaloni dhe riinstaloni aplikacionin</li>
                                <li>Kontrolloni nëse keni lidhje interneti</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Back to Home Button */}
                <div className="mt-8 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Kthehu në faqen kryesore
                    </Link>
                </div>
            </div>
        </div>
    );
}
