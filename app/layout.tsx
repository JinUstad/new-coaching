import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google'
import { ClientWidgets } from '@/components/client-widgets'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

export const viewport: Viewport = {
  themeColor: "#0f172a",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devfordevs.in"),

  title: {
    default:
      "DevForDevs – Software Development Company & IT Training Institute | Global & Ghaziabad",
    template: "%s | DevForDevs",
  },

  description:
    "DevForDevs is a global software engineering company & premier IT training institute in Ghaziabad. We deliver custom web development, mobile apps, and Next.js SaaS solutions worldwide, while offering top-rated coding bootcamps with 100% placement support.",

  applicationName: "DevForDevs",

  keywords: [
    "custom software development company",
    "web development company",
    "mobile app development company",
    "offshore software development agency",
    "hire full stack developers",
    "white label development agency",
    "nextjs development agency",
    "react native app development",
    "online coding bootcamp with placement",
    "full stack developer course online",
    "best it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "mern stack course in ghaziabad",
    "mean stack course in ghaziabad",
    "coding institute in ghaziabad",
    "software development company in ghaziabad",
    "ui ux design services worldwide",
    "devfordevs it academy",
    "devfordevs"
  ],

  authors: [
    {
      name: "DevForDevs",
      url: "https://www.devfordevs.in",
    },
  ],

  creator: "DevForDevs",

  publisher: "DevForDevs",

  category: "Education & Technology",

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
    canonical: "https://www.devfordevs.in",
    languages: {
      "en-US": "https://www.devfordevs.in",
      "en-GB": "https://www.devfordevs.in",
      "en-CA": "https://www.devfordevs.in",
      "en-AU": "https://www.devfordevs.in",
      "en-IN": "https://www.devfordevs.in",
      "x-default": "https://www.devfordevs.in",
    },
  },

  openGraph: {
    title:
      "DevForDevs – Global Software Development Company & IT Training Institute",

    description:
      "Custom Software Development, Mobile Apps, Next.js Engineering, and Industry-Leading Coding Courses with 100% placement support.",

    url: "https://www.devfordevs.in",

    siteName: "DevForDevs",

    locale: "en_US",

    alternateLocale: ["en_IN", "en_GB", "en_CA", "en_AU", "en_AE"],

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs Global Software Studio & IT Academy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "DevForDevs – Software Development Company & IT Training Institute",

    description:
      "Custom Web Development, Mobile Apps, Next.js Engineering & Live Mentored Coding Bootcamps.",

    images: ["/logo-image.jpg"],

    creator: "@DevForDevs",
  },

  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/icon.svg',
    apple: '/apple-icon.png',
  },

  manifest: "/site.webmanifest",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script
          id="theme-initializer"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}

        />
        {/* SEO Structured Data Schema */}
        <script
          id="schema-org-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["EducationalOrganization", "LocalBusiness", "ProfessionalService"],
                  "@id": "https://www.devfordevs.in/#organization",
                  name: "DevForDevs – Software Development Company & IT Training Institute",
                  alternateName: ["DevForDevs", "DevForDevs Academy", "DevForDevs Ghaziabad", "DevForDevs IT Studio"],
                  url: "https://www.devfordevs.in",
                  logo: "https://www.devfordevs.in/logo-image.jpg",
                  image: "https://www.devfordevs.in/logo-image.jpg",
                  description:
                    "DevForDevs is a global software engineering studio and top-ranked IT training institute in Ghaziabad. Providing Custom Website Development, Mobile App Development, Next.js SaaS, and online/offline coding courses with 100% placement support.",
                  email: "devfordevs001@gmail.com",
                  telephone: "+91-8512889586",
                  priceRange: "$$",
                  currenciesAccepted: "USD, EUR, GBP, AED, INR",
                  paymentAccepted: "Credit Card, Wire Transfer, PayPal, UPI, Net Banking",
                  openingHours: "Mo-Sa 09:00-19:00",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Rafikabad Colony, Dasna",
                    addressLocality: "Ghaziabad",
                    addressRegion: "Uttar Pradesh",
                    postalCode: "201001",
                    addressCountry: "IN",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 28.6812,
                    longitude: 77.5311,
                  },
                  areaServed: [
                    { "@type": "Place", name: "Worldwide" },
                    { "@type": "Country", name: "United States" },
                    { "@type": "Country", name: "United Kingdom" },
                    { "@type": "Country", name: "Canada" },
                    { "@type": "Country", name: "Australia" },
                    { "@type": "Country", name: "United Arab Emirates" },
                    { "@type": "Country", name: "India" },
                    { "@type": "City", name: "Ghaziabad" },
                    { "@type": "City", name: "Delhi" }
                  ],
                  serviceType: [
                    "Custom Website Development",
                    "Mobile App Development (iOS & Android)",
                    "Full-Stack Web Engineering (Next.js & React 19)",
                    "School ERP Software Development",
                    "White-Label Offshore Development",
                    "MERN & MEAN Stack Training Courses",
                    "UI/UX Design Systems",
                    "Search Engine Optimization (SEO)"
                  ],
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.9",
                    reviewCount: "148",
                    bestRating: "5",
                    worstRating: "1"
                  },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "IT Training Courses in Ghaziabad",
                    itemListElement: [
                      {
                        "@type": "Course",
                        name: "Website Development Course in Ghaziabad",
                        description: "Complete HTML5, CSS3, JavaScript & modern frontend web development training.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      },
                      {
                        "@type": "Course",
                        name: "MERN Stack Course in Ghaziabad",
                        description: "Full Stack software development training with MongoDB, Express.js, React.js 19, and Node.js.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      },
                      {
                        "@type": "Course",
                        name: "React Native Mobile App Development Course in Ghaziabad",
                        description: "Cross-platform iOS and Android mobile app development with React Native and Expo.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      },
                      {
                        "@type": "Course",
                        name: "MEAN Stack Course in Ghaziabad",
                        description: "Enterprise full stack development with MongoDB, Express, Angular 19, and Node.js.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      },
                      {
                        "@type": "Course",
                        name: "Video Editing & Motion Graphics Course in Ghaziabad",
                        description: "Master Adobe Premiere Pro, After Effects, color grading, and viral reel creation.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      },
                      {
                        "@type": "Course",
                        name: "UI/UX Design Course in Ghaziabad",
                        description: "Figma design systems, wireframing, high-fidelity prototypes, and user research.",
                        provider: { "@id": "https://www.devfordevs.in/#organization" }
                      }
                    ]
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.devfordevs.in/#website",
                  url: "https://www.devfordevs.in",
                  name: "DevForDevs Ghaziabad",
                  description: "Best IT Training Institute & Software Development Company in Ghaziabad",
                  publisher: {
                    "@id": "https://www.devfordevs.in/#organization",
                  },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: "https://www.devfordevs.in/blog?q={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <ClientWidgets />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  )
}
