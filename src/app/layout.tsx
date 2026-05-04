import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Player from "@/components/player/Player";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sonora BR - Agregador de Músicas Brasileiras",
  description:
    "Descubra, ouça e compartilhe as melhores músicas brasileiras. Trap, Funk, MPB, Indie BR e muito mais.",
  keywords: [
    "música brasileira",
    "trap br",
    "funk",
    "mpb",
    "indie brasileiro",
    "playlist",
    "streaming",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Navbar />
        <main className="md:ml-64 pt-16 md:pt-0 pb-32 md:pb-20">
          {children}
        </main>
        <Player />
      </body>
    </html>
  );
}
