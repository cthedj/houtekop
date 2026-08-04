import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Houtekop Firewood Sales | Tokai, Cape Town",
  description: "Premium dry seasoned firewood and braaiwood in Tokai. Collection, delivery and stacking available across Cape Town.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: `${basePath}/houtekop-logo.jpg`,
    shortcut: `${basePath}/houtekop-logo.jpg`,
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
