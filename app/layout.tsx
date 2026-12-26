import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Cursor } from "@/components/cursor";
import { MotionProvider } from "@/components/motion-provider";

const inter = localFont({
  src: "../public/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

// Custom display font (public/main_font.otf) used for all headings.
const heading = localFont({
  src: "../public/main_font.otf",
  variable: "--font-heading",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "../public/space-mono-regular.woff2", weight: "400" },
    { path: "../public/space-mono-bold.woff2", weight: "700" },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

// Canonical site URL: set NEXT_PUBLIC_SITE_URL in Vercel once deployed to your domain.
// Note: "viveksworld.builds" is a visual branding string, not a registered domain.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const title = "Vivek's World Builds — Vivek Suryawanshi | Data + AI Analyst";
const description =
  "Portfolio of Vivek Suryawanshi, a Computer Engineering student at ViMEET (University of Mumbai) focused on Data Analytics, SQL, Power BI, Artificial Intelligence, and Software Development.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Vivek Suryawanshi",
    "Vivek's World Builds",
    "Data Analyst",
    "AI Analyst",
    "Power BI",
    "SQL",
    "MySQL",
    "Python",
    "React",
    "Firebase",
    "CampusAI",
    "BlinkIT Sales Analysis",
    "CivicFlow AI",
    "GDG On Campus ViMEET",
  ],
  authors: [{ name: "Vivek Suryawanshi" }],
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    siteName: "Vivek's World Builds",
    images: ["/imgs/vivek.jpg"],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/imgs/vivek.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${heading.variable} ${spaceMono.variable}`}
      >
        <noscript>
          <style>{`main [style*="opacity"] {opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <Cursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
