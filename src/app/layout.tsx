import type { Metadata } from "next";
import { Playfair_Display, Lato, Zen_Antique } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Layout/Navigation";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

const zenAntique = Zen_Antique({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-zen-antique",
});

const eyesomeScript = localFont({
  src: [
    {
      path: './fonts/eyesome-duo-script.otf',
      weight: '400',
      style: 'normal',
    }
  ],
  variable: '--font-eyesome-script',
  display: 'swap',
  fallback: ['cursive'],
});

const mameron = localFont({
  src: [
    {
      path: './fonts/Mamelon-3-Hi-Regular.otf',
      weight: '400',
      style: 'normal',
    }
  ],
  variable: '--font-mameron',
  display: 'swap',
  fallback: ['serif'],
});

export const metadata: Metadata = {
  title: "Wedding App - 結婚式ウェブアプリ",
  description: "招待状と席次表を美しく表示する結婚式向けウェブアプリケーション",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${playfair.variable} ${lato.variable} ${zenAntique.variable} ${eyesomeScript.variable} ${mameron.variable} antialiased min-h-screen bg-background`}>
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
