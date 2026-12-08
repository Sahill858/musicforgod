
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://musicforgod.vercel.app"),

  title: {
    default: "Music For God | Christian Worship Songs & Keyboard Notes",
    template: "%s | Music For God",
  },

  description:
    "Discover Christian worship songs with chords and keyboard notes. Explore Hindi and English worship songs and download convenient PDF resources for free.",

  applicationName: "Music For God",

  other: {
    "google-adsense-account": "ca-pub-8132204324770233",
  },

  keywords: [
    "Christian worship songs",
    "Hindi Christian song chords",
    "Christian keyboard notes",
    "worship songs PDF",
    "Christian song chords",
    "keyboard notes PDF",
    "Hindi worship songs",
  ],

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    title: "Music For God | Christian Worship Songs & Keyboard Notes",
    description:
      "Explore Christian worship songs with chords and keyboard notes. Download free song PDFs.",
    siteName: "Music For God",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Music For God | Christian Worship Songs",
    description:
      "Discover Christian worship songs with chords and keyboard notes.",
  },
};

// Website structured data
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://musicforgod.vercel.app/#organization",
      name: "Music For God",
      url: "https://musicforgod.vercel.app/",
      logo: {
        "@type": "ImageObject",
        url: "https://musicforgod.vercel.app/logo.png",
      },
      sameAs: [
        "https://youtube.com/@musicforgod8008",
        "https://www.instagram.com/music_for_god_official/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://musicforgod.vercel.app/#website",
      name: "Music For God",
      url: "https://musicforgod.vercel.app/",
      publisher: {
        "@id": "https://musicforgod.vercel.app/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <Script
          id="google-adsense"
          strategy="beforeInteractive"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8132204324770233"
          crossOrigin="anonymous"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {children}
      </body>
    </html>
  );
}
