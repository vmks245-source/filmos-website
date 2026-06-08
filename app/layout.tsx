import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Filmos — Create. Distribute. Grow.",
    template: "%s | Filmos",
  },
  description:
    "A Hyderabad-based creative media company building content, films, and digital products for the world.",
  keywords: [
    "Filmos",
    "Hyderabad creative agency",
    "video production Hyderabad",
    "Telugu content network",
    "digital products",
    "brand films",
    "digital marketing Hyderabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Filmos",
    title: "Filmos — Create. Distribute. Grow.",
    description:
      "A Hyderabad-based creative media company building content, films, and digital products for the world.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Filmos — Create. Distribute. Grow.",
    description:
      "A Hyderabad-based creative media company building content, films, and digital products for the world.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
