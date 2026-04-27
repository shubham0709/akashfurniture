import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "[Your Company Name] | Furniture Manufacturer & Wooden Packaging Solutions",
  description:
    "Official profile website for [Your Company Name], a trusted furniture manufacturer and wooden packaging solutions supplier.",
  openGraph: {
    title: "[Your Company Name] | Furniture Manufacturer & Wooden Packaging Solutions",
    description:
      "Official profile website for [Your Company Name], serving domestic and international clients.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616627452069-8801321a8fbc?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Wooden furniture and manufacturing showcase",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white font-sans text-[#1A1A1A] antialiased">{children}</body>
    </html>
  );
}
