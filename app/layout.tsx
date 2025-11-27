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
  title: "BigBrother VK",
  description: "BigBrother VK Livestream",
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