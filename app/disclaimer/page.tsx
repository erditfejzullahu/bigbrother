"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, AlertTriangle, Shield, ExternalLink, FileText, Languages } from "lucide-react";

import AdContainer from "@/components/AdContainer";

export default function DisclaimerPage() {
    const [accepted, setAccepted] = useState(false);
    const [language, setLanguage] = useState<"en" | "sq">("sq"); // Default to Albanian
    const router = useRouter();
    // Removed adRef and its useEffect as AdContainer will handle ads

    const handleAccept = () => {
        if (accepted) {
            localStorage.setItem("disclaimer-accepted", "true");
            router.push("/");
        }
    };

    const content = {
        en: {
            title: "DISCLAIMER & TERMS OF USE",
            subtitle: "Please read carefully before proceeding",
            importantNotice: "IMPORTANT LEGAL NOTICE",
            importantText: "By accessing and using this website, you acknowledge and agree to the following terms and conditions. If you do not agree with any part of this disclaimer, you must immediately leave this website.",

            section1Title: "1. NO CONTENT HOSTING OR STORAGE",
            section1Text1: "THIS WEBSITE DOES NOT HOST, STORE, UPLOAD, DOWNLOAD, OR MAINTAIN ANY CONTENT. All content, including but not limited to video streams, images, text, and any other media displayed on this website, is sourced from publicly available third-party sources on the internet.",
            section1Text2: "We act solely as an aggregator and index of publicly accessible content. We do not own, control, or have any responsibility for the content displayed through this platform.",

            section2Title: "2. THIRD-PARTY CONTENT & LINKS",
            section2Text1: "All content is provided by third-party sources over which we have NO CONTROL. We do not verify, endorse, or take responsibility for the accuracy, legality, or appropriateness of any content.",
            section2Text2: "The website merely provides links and references to content that is already publicly available on the internet. Users access this content at their own risk and discretion.",

            section3Title: "3. LIMITATION OF LIABILITY",
            section3Text: "WE ASSUME NO LIABILITY OR RESPONSIBILITY for:",
            section3Items: [
                "Any content displayed, streamed, or linked from this website",
                "Copyright infringement or intellectual property violations",
                "Accuracy, completeness, or reliability of any content",
                "Any damages, losses, or harm resulting from use of this website",
                "Interruptions, errors, or unavailability of content or services",
                "Actions taken by users based on content accessed through this platform"
            ],

            section4Title: "4. USER RESPONSIBILITY",
            section4Text: "By using this website, you agree that:",
            section4Items: [
                "You are solely responsible for your use of this website and any content accessed",
                "You will comply with all applicable laws and regulations in your jurisdiction",
                "You understand that content may be subject to copyright and other intellectual property rights",
                "You will not hold this website, its operators, or affiliates liable for any issues arising from content access",
                "You are accessing content at your own risk and discretion"
            ],

            section5Title: "5. COPYRIGHT & DMCA COMPLIANCE",
            section5Text1: "We respect intellectual property rights. Since we do not host or store any content, copyright claims should be directed to the original content providers and hosting platforms.",
            section5Text2: "If you believe content linked from this website infringes your copyright, please contact the original source or hosting provider directly.",

            section6Title: "6. NO WARRANTIES",
            section6Text: "This website is provided \"AS IS\" and \"AS AVAILABLE\" without any warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.",

            section7Title: "7. INDEMNIFICATION",
            section7Text: "You agree to indemnify, defend, and hold harmless this website, its operators, affiliates, and partners from any claims, damages, losses, liabilities, and expenses arising from your use of this website or violation of these terms.",

            finalNotice: "FINAL NOTICE: This website is an informational platform only. We are not responsible for any content, its legality, accuracy, or appropriateness. All content is sourced from the public internet and we make no claims of ownership or control over it. Use at your own risk.",

            checkboxText: "I have read, understood, and agree to the above disclaimer and terms of use. I acknowledge that this website does not host, store, or control any content, and I accept full responsibility for my use of this platform.",
            acceptButton: "I Accept - Continue to Website",
            declineButton: "I Decline - Exit"
        },
        sq: {
            title: "MOHIM PËRGJEGJËSIE & KUSHTET E PËRDORIMIT",
            subtitle: "Ju lutemi lexoni me kujdes para se të vazhdoni",
            importantNotice: "NJOFTIM I RËNDËSISHËM LIGJOR",
            importantText: "Duke hyrë dhe përdorur këtë faqe interneti, ju pranoni dhe pajtoheni me kushtet dhe afatet e mëposhtme. Nëse nuk pajtoheni me ndonjë pjesë të këtij mohimi përgjegjësie, duhet të largoheni menjëherë nga kjo faqe.",

            section1Title: "1. ASNJË PRITJE OSE RUAJTJE E PËRMBAJTJES",
            section1Text1: "KJO FAQE NUK PRET, NUK RUAN, NUK NGARKON, NUK SHKARKON OSE NUK MBAN ASNJË PËRMBAJTJE. E gjithë përmbajtja, duke përfshirë por pa u kufizuar në transmetimet video, imazhet, tekstin dhe çdo media tjetër e shfaqur në këtë faqe, merret nga burime të palëve të treta të disponueshme publikisht në internet.",
            section1Text2: "Ne veprojmë vetëm si agregues dhe indeks i përmbajtjes së aksesueshme publikisht. Ne nuk zotërojmë, kontrollojmë ose kemi ndonjë përgjegjësi për përmbajtjen e shfaqur përmes kësaj platforme.",

            section2Title: "2. PËRMBAJTJA E PALËVE TË TRETA & LIDHJET",
            section2Text1: "E gjithë përmbajtja ofrohet nga burime të palëve të treta mbi të cilat ne NUK KEMI KONTROLL. Ne nuk verifikojmë, mbështesim ose marrim përgjegjësi për saktësinë, ligjshmërinë ose përshtatshmërinë e ndonjë përmbajtjeje.",
            section2Text2: "Faqja thjesht ofron lidhje dhe referenca për përmbajtje që është tashmë e disponueshme publikisht në internet. Përdoruesit aksesojnë këtë përmbajtje me rrezikun dhe diskrecionin e tyre.",

            section3Title: "3. KUFIZIMI I PËRGJEGJËSISË",
            section3Text: "NE NUK MARRIM ASNJË PËRGJEGJËSI për:",
            section3Items: [
                "Çdo përmbajtje të shfaqur, transmetuar ose të lidhur nga kjo faqe",
                "Shkelje të të drejtave të autorit ose pronësisë intelektuale",
                "Saktësinë, plotësinë ose besueshmërinë e ndonjë përmbajtjeje",
                "Çdo dëm, humbje ose dëmtim që rrjedh nga përdorimi i kësaj faqeje",
                "Ndërprerje, gabime ose pamundësi të përmbajtjes ose shërbimeve",
                "Veprime të ndërmarra nga përdoruesit bazuar në përmbajtjen e aksesuar përmes kësaj platforme"
            ],

            section4Title: "4. PËRGJEGJËSIA E PËRDORUESIT",
            section4Text: "Duke përdorur këtë faqe, ju pajtoheni që:",
            section4Items: [
                "Ju jeni përgjegjës vetëm për përdorimin tuaj të kësaj faqeje dhe çdo përmbajtje të aksesuar",
                "Do të respektoni të gjitha ligjet dhe rregulloret e zbatueshme në juridiksionin tuaj",
                "Kuptoni që përmbajtja mund të jetë subjekt i të drejtave të autorit dhe të drejtave të tjera të pronësisë intelektuale",
                "Nuk do ta mbani këtë faqe, operatorët e saj ose të afiliuarit përgjegjës për çdo problem që rrjedh nga aksesi i përmbajtjes",
                "Po aksesoni përmbajtjen me rrezikun dhe diskrecionin tuaj"
            ],

            section5Title: "5. TË DREJTAT E AUTORIT & PAJTUESHMËRIA ME DMCA",
            section5Text1: "Ne respektojmë të drejtat e pronësisë intelektuale. Meqenëse ne nuk presim ose ruajmë asnjë përmbajtje, pretendimet për të drejtat e autorit duhet t'i drejtohen ofruesve origjinalë të përmbajtjes dhe platformave pritëse.",
            section5Text2: "Nëse besoni se përmbajtja e lidhur nga kjo faqe shkel të drejtat tuaja të autorit, ju lutemi kontaktoni burimin origjinal ose ofruesin pritës drejtpërdrejt.",

            section6Title: "6. ASNJË GARANCI",
            section6Text: "Kjo faqe ofrohet \"SIKUNDËR ËSHTË\" dhe \"SIKUNDËR ËSHTË E DISPONUESHME\" pa asnjë garanci të çfarëdo lloji, qoftë të shprehur ose të nënkuptuar, duke përfshirë por pa u kufizuar në garancitë e tregtueshmërisë, përshtatshmërisë për një qëllim të veçantë ose mosshkeljes.",

            section7Title: "7. DËMSHPËRBLIMI",
            section7Text: "Ju pajtoheni të dëmshpërbleni, mbrojeni dhe mbani të padëmshëm këtë faqe, operatorët e saj, të afiliuarit dhe partnerët nga çdo pretendim, dëm, humbje, detyrime dhe shpenzime që rrjedhin nga përdorimi juaj i kësaj faqeje ose shkelja e këtyre kushteve.",

            finalNotice: "NJOFTIM PËRFUNDIMTAR: Kjo faqe është vetëm një platformë informative. Ne nuk jemi përgjegjës për asnjë përmbajtje, ligjshmërinë, saktësinë ose përshtatshmërinë e saj. E gjithë përmbajtja merret nga interneti publik dhe ne nuk pretendojmë pronësi ose kontroll mbi të. Përdoreni me rrezikun tuaj.",

            checkboxText: "Kam lexuar, kuptuar dhe pranoj mohimin e përgjegjësisë dhe kushtet e përdorimit më sipër. Pranoj që kjo faqe nuk pret, nuk ruan ose nuk kontrollon asnjë përmbajtje, dhe pranoj përgjegjësinë e plotë për përdorimin tim të kësaj platforme.",
            acceptButton: "Pranoj - Vazhdo në Faqe",
            declineButton: "Refuzoj - Dil"
        }
    };

    const t = content[language];

    return (
        <div className="min-h-screen max-h-screen h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-2 sm:p-4">
            <div className="max-w-4xl w-full h-full sm:h-auto sm:max-h-screen bg-zinc-900 border border-zinc-800 shadow-2xl flex flex-col sm:rounded-lg">
                {/* Header */}
                <div className="bg-gradient-to-r flex flex-col from-red-900/20 to-orange-900/20 border-b border-zinc-800 p-4 sm:p-6 flex-shrink-0">
                    <div className="flex items-start sm:items-center justify-between mb-2 gap-2">
                        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                            <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 flex-shrink-0" />
                            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold truncate">{t.title}</h1>
                        </div>
                        <button
                            onClick={() => setLanguage(language === "en" ? "sq" : "en")}
                            className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors flex-shrink-0"
                        >
                            <Languages className="w-4 h-4" />
                            <span className="text-sm font-medium hidden xs:inline">
                                {language === "en" ? "Shqip" : "English"}
                            </span>
                        </button>
                    </div>
                    <p className="text-zinc-400 text-xs sm:text-sm mt-1">{t.subtitle}</p>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
                    <AdContainer className="my-4" />
                    {/* Important Notice */}
                    <div className="bg-red-950/30 border border-red-900/50 rounded-lg p-3 sm:p-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                            <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-red-400 flex-shrink-0 mt-0.5" />
                            <div className="min-w-0 flex-1">
                                <h2 className="text-lg sm:text-xl font-bold text-red-400 mb-1 sm:mb-2">{t.importantNotice}</h2>
                                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">{t.importantText}</p>
                            </div>
                        </div>
                    </div>

                    {/* Section 1 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-blue-400">{t.section1Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section1Text1}</p>
                            <p className="text-sm sm:text-base leading-relaxed">{t.section1Text2}</p>
                        </div>
                    </div>

                    {/* Section 2 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-purple-400">{t.section2Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section2Text1}</p>
                            <p className="text-sm sm:text-base leading-relaxed">{t.section2Text2}</p>
                        </div>
                    </div>

                    {/* Section 3 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <X className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-red-400">{t.section3Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section3Text}</p>
                            <ul className="list-disc list-inside space-y-0.5 sm:space-y-1 ml-2 sm:ml-4 text-sm sm:text-base">
                                {t.section3Items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Section 4 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-green-400">{t.section4Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section4Text}</p>
                            <ul className="list-disc list-inside space-y-0.5 sm:space-y-1 ml-2 sm:ml-4 text-sm sm:text-base">
                                {t.section4Items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Section 5 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-yellow-400">{t.section5Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section5Text1}</p>
                            <p className="text-sm sm:text-base leading-relaxed">{t.section5Text2}</p>
                        </div>
                    </div>

                    {/* Section 6 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-orange-400">{t.section6Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section6Text}</p>
                        </div>
                    </div>

                    {/* Section 7 */}
                    <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                            <h3 className="text-base sm:text-lg font-semibold text-cyan-400">{t.section7Title}</h3>
                        </div>
                        <div className="pl-6 sm:pl-7 space-y-1 sm:space-y-2 text-zinc-300">
                            <p className="text-sm sm:text-base leading-relaxed">{t.section7Text}</p>
                        </div>
                    </div>

                    {/* Final Notice */}
                    <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 sm:p-4 mt-4 sm:mt-6">
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{t.finalNotice}</p>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-zinc-800 p-4 sm:p-6 bg-zinc-900/50 flex-shrink-0">
                    <div className="flex items-start gap-3 mb-3 sm:mb-4">
                        <input
                            type="checkbox"
                            id="accept"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                            className="mt-0.5 sm:mt-1 w-4 h-4 sm:w-5 sm:h-5 rounded border-zinc-600 bg-zinc-800 text-blue-600 focus:ring-2 focus:ring-blue-600 flex-shrink-0"
                        />
                        <label htmlFor="accept" className="text-xs sm:text-sm text-zinc-300 cursor-pointer leading-tight sm:leading-normal">
                            {t.checkboxText}
                        </label>
                    </div>
                    <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                        <button
                            onClick={handleAccept}
                            disabled={!accepted}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-medium py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors text-sm sm:text-base"
                        >
                            {t.acceptButton}
                        </button>
                        <button
                            onClick={() => window.location.href = "about:blank"}
                            className="px-4 sm:px-6 py-2 sm:py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium rounded-lg transition-colors text-sm sm:text-base"
                        >
                            {t.declineButton}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
