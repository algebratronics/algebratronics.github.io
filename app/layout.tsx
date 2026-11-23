import type React from "react"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import ClientLayout from "./client-layout"

export const metadata: Metadata = {
  metadataBase: new URL("https://algebratronics.com"),
  title: {
    default: "Algebratronics - CAD Design, PCB & Embedded Systems | Cairo, Egypt",
    template: "%s | Algebratronics",
  },
  description:
    "Professional engineering services in Cairo, Egypt. Specializing in CAD design, PCB design, embedded systems, and prototyping.",
  keywords: [
    "CAD design",
    "CAD design Egypt",
    "PCB design Cairo",
    "embedded systems",
    "prototyping",
    "Fusion 360",
    "3D modeling",
    "electronics engineering",
    "microcontroller programming",
    "Arduino",
    "ESP32",
    "engineering services Cairo",
    "Algebratronics",
    "Ahmed Ali",
  ],
  authors: [{ name: "Algebratronics", url: "https://algebratronics.com" }],
  creator: "Algebratronics",
  publisher: "Algebratronics",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://algebratronics.com",
    siteName: "Algebratronics",
    title: "Algebratronics - CAD Design, PCB & Embedded Systems",
    description:
      "Professional engineering services in Cairo, Egypt. CAD design, PCB design, embedded systems, and prototyping solutions.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Algebratronics - Engineering Excellence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Algebratronics - CAD Design, PCB & Embedded Systems",
    description:
      "Professional engineering services in Cairo, Egypt. CAD design, PCB design, embedded systems, and prototyping.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://algebratronics.com",
  },
  category: "Engineering Services",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d9488" },
    { media: "(prefers-color-scheme: dark)", color: "#0d9488" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Algebratronics",
    description:
      "Professional engineering services specializing in CAD design, PCB design, embedded systems, and prototyping.",
    url: "https://algebratronics.com",
    telephone: "+201145960473",
    email: "contact@algebratronics.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "28 Makram Ebeid, Al Mintaqah as Sadisah",
      addressLocality: "Nasr City",
      addressRegion: "Cairo Governorate",
      postalCode: "4450309",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.0607,
      longitude: 31.33547,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Ahmed Ali",
        jobTitle: "Co-Founder & Engineer",
      },
    ],
    sameAs: ["https://www.facebook.com/profile.php?id=61551076610918", "https://www.linkedin.com/company/107310123"],
    priceRange: "$$",
    image: "/og-image.jpg",
    areaServed: {
      "@type": "Country",
      name: "Egypt",
    },
    serviceType: [
      "CAD Design",
      "PCB Design",
      "Embedded Systems Development",
      "Prototyping",
      "3D Modeling",
      "Electronics Engineering",
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ClientLayout>{children}</ClientLayout>
    </>
  )
}
