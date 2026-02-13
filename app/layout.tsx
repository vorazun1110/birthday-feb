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
  metadataBase: new URL("https://birthday-feb.vercel.app"),
  title: "Happy Birthday Sister! 🎂",
  description: "A special surprise just for you! Open to see your gift 🎁",
  openGraph: {
    title: "Happy Birthday Sister! 🎂",
    description: "A special surprise just for you! Open to see your gift 🎁",
    url: "https://birthday-feb.vercel.app", // This will be the production URL
    siteName: "Birthday Greetings",
    images: [
      {
        url: "/saraa.jpg",
        width: 1200,
        height: 630,
        alt: "Birthday Greeting",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Birthday Sister! 🎂",
    description: "A special surprise just for you! Open to see your gift 🎁",
    images: ["/saraa.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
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
