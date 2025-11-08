import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Agentic Launch Architect",
  description:
    "Generate a single-click monetization kit for your digital products — landing page, launch plan, and checkout system ready to deploy.",
  metadataBase: new URL("https://agentic-361ef48a.vercel.app"),
  openGraph: {
    title: "Agentic Launch Architect",
    description:
      "Ship a conversion-ready sales experience for your digital product in one click.",
    url: "https://agentic-361ef48a.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Launch Architect",
    description:
      "Build your monetisation engine in a single click — landing copy, email drops, and checkout flow included.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
