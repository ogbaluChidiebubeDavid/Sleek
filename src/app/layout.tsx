import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/bricolage.woff2",
  weight: "400 800",
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = localFont({
  src: "./fonts/instrument.woff2",
  weight: "400 700",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sleek AI — Conversational Commerce on WhatsApp & Telegram",
  description:
    "Sleek is an AI shopper for streetwear, activewear and footwear from KYC-verified Nigerian vendors. Tell it what you want, pay into a safe hold, and track delivery, all in your chat.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png?v=3" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico?v=3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
      </head>
      <body className="antialiased bg-[var(--color-surface-default,#ffffff)] text-[var(--color-text-primary,#0f2a1d)] font-sans">
        {/* Telegram Mini App SDK — no-op outside Telegram */}
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
