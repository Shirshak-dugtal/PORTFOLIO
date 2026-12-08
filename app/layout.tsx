import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { getPersonalInfo } from "@/lib/content";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const info = await getPersonalInfo();
  const title = `${info.name} — ${info.role}`;

  return {
    title: {
      default: title,
      template: `%s — ${info.name}`,
    },
    description: info.headline,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://sorenvale.dev",
    ),
    openGraph: {
      title,
      description: info.headline,
      type: "website",
      locale: "en_US",
      siteName: info.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: info.headline,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body className="bg-ink font-sans text-bone antialiased">
        <noscript>
          <style>{`.site-loader{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
