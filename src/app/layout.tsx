import type { Metadata } from "next";
import { Outfit, Fraunces } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zaplaw.io"),
  title: {
    default: "ZapLaw — The AI Workspace for Indian Lawyers",
    template: "%s | ZapLaw",
  },
  description:
    "Research, drafting, matter management, eCourts, and an AI that actually understands Indian law — for the bar, by the bar. Built on 45M+ Indian judgments, BNS-aware, and grounded in real precedents. From the makers of Zaptick.",
  keywords: [
    "AI legal research India",
    "legal SaaS India",
    "lawyer software India",
    "case management India",
    "Indian Kanoon alternative",
    "CaseMine alternative",
    "LegitQuest alternative",
    "BNS BNSS BSA",
    "eCourts integration",
    "AI legal drafting India",
    "Supreme Court judgments",
    "High Court judgments",
    "Indian legal technology",
  ],
  openGraph: {
    title: "ZapLaw — The AI Workspace for Indian Lawyers",
    description:
      "Research, drafting, matter management, eCourts, and an AI that actually understands Indian law.",
    url: "https://zaplaw.io",
    siteName: "ZapLaw",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZapLaw — The AI Workspace for Indian Lawyers",
    description:
      "Research, drafting, matter management, eCourts, and an AI that actually understands Indian law.",
  },
  alternates: {
    canonical: "https://zaplaw.io",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable}`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <body className="antialiased bg-paper">{children}</body>
    </html>
  );
}
