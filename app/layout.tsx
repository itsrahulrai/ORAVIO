import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://novara-marketplace.example.com"),
  title: {
    default: "ORAVIO  — Premium Multi-Vendor Marketplace",
    template: "%s | ORAVIO ",
  },
  description:
    "Shop thousands of verified vendors on ORAVIO . Premium fashion, electronics, home & living, beauty, and more with fast delivery and secure payments.",
  keywords: [
    "marketplace",
    "ecommerce",
    "multi-vendor",
    "online shopping",
    "fashion",
    "electronics",
  ],
  openGraph: {
    title: "ORAVIO  — Premium Multi-Vendor Marketplace",
    description:
      "Shop thousands of verified vendors on ORAVIO  with fast delivery and secure payments.",
    url: "https://novara-marketplace.example.com",
    siteName: "Shop",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Novara — Premium Multi-Vendor Marketplace",
    description:
      "Shop thousands of verified vendors on Novara with fast delivery and secure payments.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-bg)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
