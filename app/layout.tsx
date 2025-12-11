import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ormond Steam & Clean | Professional Carpet Cleaning in Ormond Beach, FL",
  description: "The deepest clean in Volusia County — or it's free. Professional carpet cleaning, pet odor elimination, and upholstery revival for Ormond Beach homes and businesses.",
  keywords: "carpet cleaning, Ormond Beach, Volusia County, pet odor removal, upholstery cleaning, steam cleaning, professional cleaning",
  openGraph: {
    title: "Ormond Steam & Clean | The Deepest Clean in Volusia County",
    description: "Removing stains, odors, and allergens from Ormond homes since 2024. Professional carpet cleaning with a satisfaction guarantee.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
