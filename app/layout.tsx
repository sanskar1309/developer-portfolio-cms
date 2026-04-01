import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXTAUTH_URL ?? "https://developer-portfolio-cms-livid.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sanskar Maharwade | Full Stack Developer",
    template: "%s | Sanskar Maharwade",
  },
  description:
    "Sanskar Maharwade — Full Stack Developer building scalable web products with Next.js, TypeScript, and modern engineering practices.",
  keywords: [
    "Sanskar Maharwade",
    "Full Stack Developer",
    "Next.js Developer",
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
    title: "Sanskar Maharwade | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web products with Next.js, TypeScript, and modern engineering practices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanskar Maharwade | Full Stack Developer",
    description:
      "Full Stack Developer building scalable web products with Next.js, TypeScript, and modern engineering practices.",
    creator: "@sanskarmaharwade",
  },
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
