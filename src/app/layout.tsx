import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { Geist } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/sanity/content";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    title: s.siteTitle,
    description: s.description,
    metadataBase: new URL(s.url),
    icons: {
      icon: [
        { url: "/images/window.ico", media: "(prefers-color-scheme: light)" },
        { url: "/images/window-white.ico", media: "(prefers-color-scheme: dark)" },
      ],
    },
    openGraph: {
      title: s.siteTitle,
      description: s.description,
      url: s.url,
      siteName: s.siteName,
      images: [{ url: s.ogImage, width: 1200, height: 630 }],
      type: "website",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${geist.variable}`}>
      <body className="min-h-screen antialiased bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
