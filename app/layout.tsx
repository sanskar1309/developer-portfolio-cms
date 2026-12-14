import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteConfig } from "@/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// No `weight` list: Space Grotesk is a variable font (300–700), so this loads one
// variable file per subset. Listing fixed weights made Google Fonts intermittently
// return `/l/font?kit=…&skey=…` URLs, which Turbopack can't parse ("next/font/google
// queries have exactly one entry") — that was failing Vercel builds at random.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sanskar Maharwade | Frontend Engineer",
    template: "%s | Sanskar Maharwade",
  },
  description:
    "Frontend engineer with 3 years building production SaaS and compliance platforms in React, Next.js, Vue and TypeScript.",
  keywords: [
    "Sanskar Maharwade",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "Vue Developer",
    "TypeScript",
    "Web Developer India",
  ],
  authors: [{ name: "Sanskar Maharwade", url: siteUrl }],
  creator: "Sanskar Maharwade",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sanskar Maharwade",
    title: "Sanskar Maharwade | Frontend Engineer",
    description:
      "Frontend engineer with 3 years building production SaaS and compliance platforms in React, Next.js, Vue and TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanskar Maharwade | Frontend Engineer",
    description:
      "Frontend engineer with 3 years building production SaaS and compliance platforms in React, Next.js, Vue and TypeScript.",
    creator: "@sanskarmaharwade",
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {process.env.SUPABASE_URL && (
          <link rel="preconnect" href={process.env.SUPABASE_URL} />
        )}
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
