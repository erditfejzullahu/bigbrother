import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { DialogProvider } from "@/context/DialogContext";
import Script from 'next/script'

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Big Brother VIP Kosova & Albania - Live Stream",
    template: "%s | Big Brother VIP Live"
  },
  description: "Watch Big Brother VIP Kosova and Albania live streaming 24/7. Follow your favorite VIP contestants in real-time with uninterrupted coverage of the most popular reality show.",
  keywords: [
    "Big Brother VIP",
    "Big Brother Kosova",
    "Big Brother Albania",
    "live stream",
    "reality show",
    "VIP contestants",
    "Big Brother live",
    "Big Brother 24/7"
  ].join(", "),

  // Icons configuration
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },

  // Manifest for PWA
  manifest: "/site.webmanifest",

  // Theme color for mobile browsers
  themeColor: "#000000",

  // Apple specific meta
  appleWebApp: {
    capable: true,
    title: "Big Brother VIP Live",
    statusBarStyle: "black-translucent",
  },

  // Open Graph for social media
  openGraph: {
    title: "Big Brother VIP Kosova & Albania - Live Stream",
    description: "Watch Big Brother VIP Kosova and Albania live streaming 24/7. Follow your favorite VIP contestants in real-time.",
    type: "website",
    locale: "en_US",
    siteName: "Big Brother VIP Live",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Big Brother VIP Live Stream",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Big Brother VIP Kosova & Albania - Live Stream",
    description: "Watch Big Brother VIP Kosova and Albania live streaming 24/7",
    images: ["/og-image.png"],
  },

  // Additional metadata
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Alternates for multilingual support
  alternates: {
    canonical: "https://shikobigbrother.com",
    languages: {
      'en': 'https://shikobigbrother.com',
      'sq': 'https://shikobigbrother.com',
    },
  },
};

// Albanian metadata (you can use this for Albanian language pages)
export const albanianMetadata: Metadata = {
  title: {
    default: "Big Brother VIP Kosovë & Shqipëri - Transmetim Live",
    template: "%s | Big Brother VIP Live"
  },
  description: "Shikoni transmetimin live të Big Brother VIP Kosovë dhe Shqipëri 24/7. Ndjekni kontestantët tuaj të preferuar VIP në kohë reale me mbulim të pandërprerë të programit më të njohur realitet.",
  keywords: [
    "Big Brother VIP",
    "Big Brother Kosovë",
    "Big Brother Shqipëri",
    "transmetim live",
    "program realitet",
    "kontestantë VIP",
    "Big Brother live",
    "Big Brother 24/7"
  ].join(", "),

  // Same icons for both languages
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",
  themeColor: "#000000",
  appleWebApp: {
    capable: true,
    title: "Big Brother VIP Live",
    statusBarStyle: "black-translucent",
  },

  openGraph: {
    title: "Big Brother VIP Kosovë & Shqipëri - Transmetim Live",
    description: "Shikoni transmetimin live të Big Brother VIP Kosovë dhe Shqipëri 24/7. Ndjekni kontestantët tuaj të preferuar VIP në kohë reale.",
    type: "website",
    locale: "sq_AL",
    siteName: "Big Brother VIP Live",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Big Brother VIP Transmetim Live",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Critical scripts that need to load early */}
        <script
          src="https://cmp.gatekeeperconsent.com/min.js"
          data-cfasync="false"
        />
        <script
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          data-cfasync="false"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-62T7SSKHFD"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-62T7SSKHFD');
            `,
          }}
        />
      </head>
      <body className={montserrat.className}>
        {/* Non-critical scripts */}
        <Script
          src="//www.ezojs.com/ezoic/sa.min.js"
          strategy="afterInteractive"
          async
        />
        <Script
          id="ezoic-standalone"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.ezstandalone = window.ezstandalone || {};
              ezstandalone.cmd = ezstandalone.cmd || [];
            `,
          }}
        />

        <DialogProvider>
          {children}
        </DialogProvider>
      </body>
    </html>
  );
}