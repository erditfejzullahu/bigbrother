import Link from "next/link";
import { ArrowLeft, Shield, Eye, Lock, Database, Cookie, Mail } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy - Big Brother VIP Live",
    description: "Privacy policy for Big Brother VIP Live streaming platform. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            {/* Header */}
            <header className="border-b border-zinc-800 bg-zinc-900 sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span className="text-sm sm:text-base">Back</span>
                        </Link>
                        <div className="flex-1">
                            <h1 className="text-xl sm:text-2xl font-bold">Privacy Policy</h1>
                            <p className="text-sm text-zinc-400 mt-1">Last updated: November 28, 2025</p>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                {/* Introduction */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 sm:p-6 mb-8">
                    <div className="flex gap-3">
                        <Shield className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                        <div>
                            <h2 className="font-bold text-lg mb-2">Your Privacy Matters</h2>
                            <p className="text-zinc-300 text-sm sm:text-base">
                                At Big Brother VIP Live, we are committed to protecting your privacy and ensuring
                                the security of your personal information. This Privacy Policy explains how we
                                collect, use, and safeguard your data when you use our streaming platform.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Sections */}
                <div className="space-y-8">
                    {/* Section 1: Information We Collect */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Database className="w-6 h-6 text-purple-400" />
                            <h2 className="text-xl font-bold">1. Information We Collect</h2>
                        </div>
                        <div className="space-y-4 text-zinc-300">
                            <div>
                                <h3 className="font-semibold text-zinc-100 mb-2">Account Information</h3>
                                <p className="text-sm sm:text-base">
                                    When you create an account, we collect:
                                </p>
                                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm sm:text-base">
                                    <li>Email address</li>
                                    <li>Username</li>
                                    <li>Display name</li>
                                    <li>Profile picture (optional)</li>
                                    <li>Password (encrypted)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold text-zinc-100 mb-2">Usage Data</h3>
                                <p className="text-sm sm:text-base">
                                    We automatically collect information about how you use our platform:
                                </p>
                                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-sm sm:text-base">
                                    <li>IP address</li>
                                    <li>Browser type and version</li>
                                    <li>Device information</li>
                                    <li>Pages visited and time spent</li>
                                    <li>Voting and commenting activity</li>
                                    <li>Chat messages</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: How We Use Your Information */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Eye className="w-6 h-6 text-green-400" />
                            <h2 className="text-xl font-bold">2. How We Use Your Information</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>We use the collected information for the following purposes:</p>
                            <ul className="list-disc list-inside ml-4 space-y-2">
                                <li><strong className="text-zinc-100">Account Management:</strong> To create and manage your account, authenticate your identity, and provide customer support.</li>
                                <li><strong className="text-zinc-100">Platform Features:</strong> To enable voting, commenting, live chat, and other interactive features.</li>
                                <li><strong className="text-zinc-100">Content Delivery:</strong> To stream video content and optimize your viewing experience.</li>
                                <li><strong className="text-zinc-100">Security:</strong> To detect and prevent fraud, abuse, and unauthorized access.</li>
                                <li><strong className="text-zinc-100">Analytics:</strong> To understand how users interact with our platform and improve our services.</li>
                                <li><strong className="text-zinc-100">Communication:</strong> To send important updates, notifications, and respond to your inquiries.</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 3: Data Storage and Security */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Lock className="w-6 h-6 text-yellow-400" />
                            <h2 className="text-xl font-bold">3. Data Storage and Security</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                We implement industry-standard security measures to protect your personal information:
                            </p>
                            <ul className="list-disc list-inside ml-4 space-y-2">
                                <li>All passwords are encrypted using bcrypt hashing</li>
                                <li>Data is transmitted over secure HTTPS connections</li>
                                <li>Regular security audits and updates</li>
                                <li>Access controls and authentication mechanisms</li>
                                <li>Data is stored on secure servers with backup systems</li>
                            </ul>
                            <p className="mt-4">
                                However, no method of transmission over the internet is 100% secure. While we
                                strive to protect your data, we cannot guarantee absolute security.
                            </p>
                        </div>
                    </section>

                    {/* Section 4: Cookies and Tracking */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Cookie className="w-6 h-6 text-orange-400" />
                            <h2 className="text-xl font-bold">4. Cookies and Tracking Technologies</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                We use cookies and similar tracking technologies to enhance your experience:
                            </p>
                            <ul className="list-disc list-inside ml-4 space-y-2">
                                <li><strong className="text-zinc-100">Essential Cookies:</strong> Required for authentication and core platform functionality</li>
                                <li><strong className="text-zinc-100">Preference Cookies:</strong> Remember your settings and preferences</li>
                                <li><strong className="text-zinc-100">Analytics Cookies:</strong> Help us understand how you use our platform</li>
                            </ul>
                            <p className="mt-4">
                                You can control cookies through your browser settings, but disabling certain
                                cookies may limit platform functionality.
                            </p>
                        </div>
                    </section>

                    {/* Section 5: Data Sharing */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-6 h-6 text-red-400" />
                            <h2 className="text-xl font-bold">5. Data Sharing and Third Parties</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                We do not sell your personal information. We may share data only in the following circumstances:
                            </p>
                            <ul className="list-disc list-inside ml-4 space-y-2">
                                <li><strong className="text-zinc-100">Service Providers:</strong> With trusted third-party services that help us operate the platform (e.g., hosting, analytics)</li>
                                <li><strong className="text-zinc-100">Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                                <li><strong className="text-zinc-100">Public Information:</strong> Your username, profile picture, comments, and votes are visible to other users</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 6: Your Rights */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-6 h-6 text-cyan-400" />
                            <h2 className="text-xl font-bold">6. Your Privacy Rights</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>You have the following rights regarding your personal data:</p>
                            <ul className="list-disc list-inside ml-4 space-y-2">
                                <li><strong className="text-zinc-100">Access:</strong> Request a copy of your personal data</li>
                                <li><strong className="text-zinc-100">Correction:</strong> Update or correct inaccurate information</li>
                                <li><strong className="text-zinc-100">Deletion:</strong> Request deletion of your account and associated data</li>
                                <li><strong className="text-zinc-100">Portability:</strong> Request your data in a portable format</li>
                                <li><strong className="text-zinc-100">Objection:</strong> Object to certain data processing activities</li>
                            </ul>
                            <p className="mt-4">
                                To exercise these rights, please contact us using the information provided below.
                            </p>
                        </div>
                    </section>

                    {/* Section 7: Children's Privacy */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-6 h-6 text-pink-400" />
                            <h2 className="text-xl font-bold">7. Children's Privacy</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                Our platform is not intended for children under the age of 13. We do not knowingly
                                collect personal information from children. If you believe we have collected
                                information from a child, please contact us immediately.
                            </p>
                        </div>
                    </section>

                    {/* Section 8: Ezoic Services */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Cookie className="w-6 h-6 text-indigo-400" />
                            <h2 className="text-xl font-bold">8. Ezoic Services</h2>
                        </div>
                        <div className="space-y-4 text-zinc-300 text-sm sm:text-base">
                            <p>
                                This website uses the services of Ezoic Inc. ("Ezoic"), including to manage
                                third-party interest-based advertising. Ezoic may employ a variety of technologies
                                on this website, including tools to serve content, display advertisements and enable
                                advertising to visitors of this website, which may utilize first and third-party cookies.
                            </p>
                            <p>
                                A cookie is a small text file sent to your device by a web server that enables the
                                website to remember information about your browsing activity. First-party cookies are
                                created by the site you are visiting, while third-party cookies are set by domains
                                other than the one you're visiting. Ezoic and our partners may place third-party
                                cookies, tags, beacons, pixels, and similar technologies to monitor interactions with
                                advertisements and optimize ad targeting.
                            </p>
                            <p>
                                Please note that disabling cookies may limit access to certain content and features
                                on the website, and rejecting cookies does not eliminate advertisements but will
                                result in non-personalized advertising. You can find more information about cookies
                                and how to manage them{" "}
                                <a
                                    href="https://youradchoices.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-400 hover:underline"
                                >
                                    here
                                </a>.
                            </p>

                            <div className="bg-zinc-950 border border-zinc-700 rounded-lg p-4 mt-4">
                                <h3 className="font-semibold text-zinc-100 mb-3">Data Collected for Personalized Ads</h3>
                                <p className="mb-2">
                                    The following information may be collected, used, and stored in a cookie when
                                    serving personalized ads:
                                </p>
                                <ul className="list-disc list-inside ml-4 space-y-1">
                                    <li>IP address</li>
                                    <li>Operating system type and version</li>
                                    <li>Device type</li>
                                    <li>Language preferences</li>
                                    <li>Web browser type</li>
                                    <li>Email (in a hashed or encrypted form)</li>
                                </ul>
                            </div>

                            <p className="mt-4">
                                Ezoic and its partners may use this data in combination with information that has
                                been independently collected to deliver targeted advertisements across various
                                platforms and websites. Ezoic's partners may also gather additional data, such as
                                unique IDs, advertising IDs, geolocation data, usage data, device information,
                                traffic data, referral sources, and interactions between users and websites or
                                advertisements, to create audience segments for targeted advertising across different
                                devices, browsers, and apps.
                            </p>

                            <p>
                                You can find more information about interest-based advertising and how to manage
                                them{" "}
                                <a
                                    href="https://youradchoices.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-400 hover:underline"
                                >
                                    here
                                </a>.
                            </p>

                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mt-4">
                                <p className="text-sm">
                                    <strong className="text-blue-400">Additional Resources:</strong>
                                </p>
                                <ul className="mt-2 space-y-1 text-sm">
                                    <li>
                                        • Ezoic's privacy policy:{" "}
                                        <a
                                            href="https://ezoic.com/privacy/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 hover:underline"
                                        >
                                            ezoic.com/privacy
                                        </a>
                                    </li>
                                    <li>
                                        • Ezoic's advertising partners:{" "}
                                        <a
                                            href="https://www.ezoic.com/privacy-policy/advertising-partners/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 hover:underline"
                                        >
                                            ezoic.com/privacy-policy/advertising-partners
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Section 9: Changes to Privacy Policy */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Mail className="w-6 h-6 text-blue-400" />
                            <h2 className="text-xl font-bold">9. Changes to This Policy</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                We may update this Privacy Policy from time to time. We will notify you of any
                                significant changes by posting the new policy on this page and updating the
                                "Last updated" date. We encourage you to review this policy periodically.
                            </p>
                        </div>
                    </section>

                    {/* Section 10: Contact Us */}
                    <section className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Mail className="w-6 h-6 text-green-400" />
                            <h2 className="text-xl font-bold">10. Contact Information</h2>
                        </div>
                        <div className="space-y-3 text-zinc-300 text-sm sm:text-base">
                            <p>
                                If you have any questions, concerns, or requests regarding this Privacy Policy
                                or your personal data, please contact us:
                            </p>
                            <div className="bg-zinc-950 border border-zinc-700 rounded-lg p-4 mt-4">
                                <p className="font-semibold text-zinc-100 mb-2">Big Brother VIP Live</p>
                                <p>Email: <a href="mailto:shikobigbrother@gmail.com" className="text-blue-400 hover:underline">shikobigbrother@gmail.com</a></p>
                                <p className="mt-2 text-xs text-zinc-500">
                                    We will respond to your inquiry within 30 days.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Back to Home Button */}
                <div className="mt-8 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Home
                    </Link>
                </div>

                <span id="ezoic-privacy-policy-embed"></span>
            </div>
        </div>
    );
}
