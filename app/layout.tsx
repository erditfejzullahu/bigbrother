import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { DialogProvider } from "@/context/DialogContext";
import Script from 'next/script'
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Big Brother VIP Kosovë & Shqipëri - Transmetim Live",
    template: "%s | Big Brother VIP Live"
  },
  description: "Shikoni transmetimin live të Big Brother VIP Kosovë dhe Shqipëri 24/7. Ndiqni kontestantët tuaj të preferuar VIP në kohë reale me mbulim të pandërprerë të programit më popullor realitet.",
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
    title: "Big Brother VIP Kosovë & Shqipëri - Transmetim Live",
    description: "Shikoni transmetimin live të Big Brother VIP Kosovë dhe Shqipëri 24/7. Ndiqni kontestantët tuaj të preferuar VIP në kohë reale.",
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

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Big Brother VIP Kosovë & Shqipëri - Transmetim Live",
    description: "Shikoni transmetimin live të Big Brother VIP Kosovë dhe Shqipëri 24/7",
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
        <GoogleTagManager gtmId="G-62T7SSKHFD" />
        {/* <Script
          type="text/javascript"
          src="//jadeinvitelawsuit.com/52/36/56/523656b03c389bed2cf1f1802bf8e465.js"
        /> */}
      </head>
      <body className={montserrat.className}>

        <DialogProvider>
          {children}
        </DialogProvider>
        <GoogleAnalytics gaId="G-62T7SSKHFD" />

        <Script type="text/javascript" src="//pl28147988.effectivegatecpm.com/34/8e/d3/348ed303a7ffa9c6b37e4d590f6fd6b6.js" />
      </body>
    </html>
  );
}