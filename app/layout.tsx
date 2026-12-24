
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";
import WhatsAppButton from "@/components/home/WhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.makynconstruction.co.ke";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",

  "@id": `${siteUrl}/#business`,

  name: "Makyn Construction Company Limited",
  legalName: "Makyn Construction Company Limited",
  alternateName: "Makyn Construction",

  url: siteUrl,

  description:
    "Makyn Construction Company Limited is a construction company in Kenya providing residential and commercial building construction, renovations, masonry, carpentry, roofing, ceiling installation, painting and finishing services.",

  telephone: "+254798620983",
  email: "makyn630@gmail.com",

  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/projects/arcit.jpeg`,

  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },

  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },

  sameAs: [
    "https://www.facebook.com/hassankombeali",
    "https://www.instagram.com/maktafkinyua?utm_source=qr&bqrl=MWNoZHkzd3Y3N3g3Yg==",
  ],

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+254798620983",
    email: "makyn630@gmail.com",
    contactType: "customer service",
    areaServed: "KE",
    availableLanguage: ["English", "Swahili"],
  },

  knowsAbout: [
    "Building construction",
    "Residential construction",
    "Commercial construction",
    "Renovations and remodelling",
    "Masonry",
    "Carpentry",
    "Roofing",
    "Ceiling installation",
    "Painting",
    "Finishing",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  alternates: {
    canonical: "/",
  },

  title: {
    default:
      "Makyn Construction Company Limited | Building Contractors in Kenya",
    template: "%s | Makyn Construction",
  },

  description:
    "Makyn Construction Company Limited is a construction company in Kenya providing building construction, renovations, masonry, carpentry, roofing, ceiling installation, painting and finishing services.",

  applicationName: "Makyn Construction Company Limited",

  keywords: [
    "Makyn Construction Company Limited",
    "Makyn Construction",
    "construction company in Kenya",
    "building contractors in Kenya",
    "construction company in Nairobi",
    "house construction in Kenya",
    "building construction",
    "renovations and remodelling",
    "masonry and carpentry",
    "roofing and ceiling installation",
    "painting and finishing",
    "residential construction",
    "commercial construction",
  ],

  authors: [
    {
      name: "Makyn Construction Company Limited",
    },
  ],

  creator: "Makyn Construction Company Limited",
  publisher: "Makyn Construction Company Limited",

  openGraph: {
    title:
      "Makyn Construction Company Limited | Your Trusted Construction Partner",

    description:
      "Building with purpose, quality and commitment. Discover professional construction, renovation and finishing services from Makyn Construction Company Limited in Kenya.",

    url: siteUrl,
    siteName: "Makyn Construction Company Limited",
    locale: "en_KE",
    type: "website",

    images: [
      {
        url: "/images/projects/arcit.jpeg",
        width: 738,
        height: 415,
        alt: "Construction project by Makyn Construction Company Limited",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Makyn Construction Company Limited",
    description:
      "Your trusted construction partner. Quality building, renovation and construction solutions in Kenya.",
    images: ["/images/projects/arcit.jpeg"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172b3a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="min-h-full">
        <Header />
        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
