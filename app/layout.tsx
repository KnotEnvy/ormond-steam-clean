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
  metadataBase: new URL('https://ormondsteamclean.com'),
  title: "Ormond Steam & Clean | Professional Carpet Cleaning in Ormond Beach, FL",
  description: "The deepest clean in Volusia County — or it's free. Professional carpet cleaning, pet odor elimination, and upholstery revival for Ormond Beach homes and businesses. Same day service available.",
  keywords: "carpet cleaning, Ormond Beach, Volusia County, pet odor removal, upholstery cleaning, steam cleaning, professional cleaning, Daytona Beach, Port Orange, Palm Coast",
  authors: [{ name: "Ormond Steam & Clean" }],
  creator: "Ormond Steam & Clean",
  publisher: "Ormond Steam & Clean",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "Ormond Steam & Clean | The Deepest Clean in Volusia County",
    description: "Removing stains, odors, and allergens from Ormond homes since 2024. Professional carpet cleaning with a 100% satisfaction guarantee. New customer special: 3 rooms for $149!",
    type: "website",
    locale: "en_US",
    siteName: "Ormond Steam & Clean",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ormond Steam & Clean - Professional Carpet Cleaning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ormond Steam & Clean | Professional Carpet Cleaning",
    description: "The deepest clean in Volusia County — or it's free. Same day service available. Call (386) 555-0199",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://ormondsteamclean.com",
  },
  category: "Home Services",
};

// Schema.org LocalBusiness structured data
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://ormondsteamclean.com/#business",
  name: "Ormond Steam & Clean",
  description: "Professional carpet cleaning, pet odor elimination, and upholstery revival services in Ormond Beach and Volusia County, FL.",
  url: "https://ormondsteamclean.com",
  telephone: "+1-386-555-0199",
  email: "info@ormondsteamclean.com",
  image: "https://ormondsteamclean.com/og-image.jpg",
  logo: "https://ormondsteamclean.com/logo.png",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Main Street",
    addressLocality: "Ormond Beach",
    addressRegion: "FL",
    postalCode: "32174",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.2858,
    longitude: -81.0559,
  },
  areaServed: [
    { "@type": "City", name: "Ormond Beach", containedInPlace: { "@type": "State", name: "Florida" } },
    { "@type": "City", name: "Daytona Beach", containedInPlace: { "@type": "State", name: "Florida" } },
    { "@type": "City", name: "Port Orange", containedInPlace: { "@type": "State", name: "Florida" } },
    { "@type": "City", name: "Palm Coast", containedInPlace: { "@type": "State", name: "Florida" } },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "127",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cleaning Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Carpet Steam Cleaning",
          description: "Professional deep steam cleaning for residential and commercial carpets",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pet Odor Elimination",
          description: "Enzyme-based treatment to neutralize pet urine and odors",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Upholstery Cleaning",
          description: "Fabric-safe steam cleaning for sofas, chairs, and cushions",
        },
      },
    ],
  },
  sameAs: [
    "https://www.facebook.com/ormondsteamclean",
    "https://www.instagram.com/ormondsteamclean",
  ],
};

// FAQ Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does carpet cleaning take to dry?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With our professional steam cleaning method, carpets typically dry within 2-4 hours. We use powerful extraction equipment that removes most moisture, and proper ventilation can speed up the process.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer same-day carpet cleaning service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! We offer same-day service for most appointments when you call before noon. We understand that sometimes you need your carpets cleaned quickly, and we're here to help.",
      },
    },
    {
      "@type": "Question",
      name: "Is your carpet cleaning safe for pets and children?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We use eco-friendly, non-toxic cleaning solutions that are completely safe for pets and children. Your family can return to the cleaned areas as soon as the carpet is dry.",
      },
    },
    {
      "@type": "Question",
      name: "What areas do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We proudly serve Ormond Beach, Daytona Beach, Port Orange, Palm Coast, and surrounding areas in Volusia County, Florida.",
      },
    },
    {
      "@type": "Question",
      name: "What is your satisfaction guarantee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer a 100% satisfaction guarantee. If you're not completely happy with our cleaning results, we'll re-clean the area for free. If you're still not satisfied, we'll refund your money.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#00A4CC" />
        <meta name="geo.region" content="US-FL" />
        <meta name="geo.placename" content="Ormond Beach" />
        <meta name="geo.position" content="29.2858;-81.0559" />
        <meta name="ICBM" content="29.2858, -81.0559" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
