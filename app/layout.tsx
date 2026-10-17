import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { FloatingContact } from '@/components/floating-contact'
import { PromoModal } from '@/components/promo-modal'
import { GoogleAnalytics } from '@next/third-parties/google'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const viewport: Viewport = {
  themeColor: "#0f172a",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devfordevs.in"),

  title: {
    default:
      "Best IT Training Institute in Ghaziabad | Web Development & App Development Courses | DevForDevs",
    template: "%s | DevForDevs Ghaziabad",
  },

  description:
    "DevForDevs is the #1 IT Training Institute and Software Development Company in Ghaziabad. Learn Web Development, MERN Stack, MEAN Stack, React Native App Development, UI/UX Design, and Video Editing with live projects & 100% placement support.",

  applicationName: "DevForDevs",

  keywords: [
    "best it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "mern stack course in ghaziabad",
    "mean stack course in ghaziabad",
    "full stack developer course ghaziabad",
    "coding institute in ghaziabad",
    "react js course in ghaziabad",
    "node js training institute ghaziabad",
    "ui ux design course in ghaziabad",
    "video editing course in ghaziabad",
    "computer coaching in dasna ghaziabad",
    "best coding classes in ghaziabad",
    "it courses in ghaziabad with placement",
    "software development company in ghaziabad",
    "website development company in ghaziabad",
    "mobile app development in ghaziabad",
    "school erp software development ghaziabad",
    "devfordevs it academy",
    "devfordevs ghaziabad",
    "coding bootcamp delhi ncr"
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
  },

  openGraph: {
    title:
      "Best IT Training Institute & Software Development Company in Ghaziabad | DevForDevs",

    description:
      "Learn Web Development, MERN Stack, React Native App Development, UI/UX Design, and Video Editing at DevForDevs IT Academy in Ghaziabad with 100% placement support.",

    url: "https://www.devfordevs.in",

    siteName: "DevForDevs IT Academy",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs IT Training Institute Ghaziabad",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Best IT Training Institute & Software Company in Ghaziabad | DevForDevs",

    description:
      "Master Web Development, App Development, MERN Stack & Video Editing with live projects & 100% placement support in Ghaziabad.",

    images: ["/logo-image.jpg"],

    creator: "@DevForDevs",
  },

  icons: {
    icon: "/favicon-icon.png",
    shortcut: "/favicon-icon.png",
    apple: "/apple-touch-icon.png",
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
                  "@type": ["EducationalOrganization", "LocalBusiness"],
                  "@id": "https://www.devfordevs.in/#organization",
                  name: "DevForDevs – Best IT Training Institute & Software Development Company",
                  alternateName: ["DevForDevs", "DevForDevs Academy", "DevForDevs Ghaziabad", "DevForDevs IT Institute"],
                  url: "https://www.devfordevs.in",
                  logo: "https://www.devfordevs.in/logo-image.jpg",
                  image: "https://www.devfordevs.in/logo-image.jpg",
                  description:
                    "DevForDevs is Ghaziabad's premier IT Training Institute and Software Development Company. Offering industry-grade courses in Web Development, MERN Stack, React Native App Development, UI/UX Design, and Video Editing with 1-on-1 mentorship & job placement assistance.",
                  email: "devfordevs001@gmail.com",
                  telephone: "+91-8512889586",
                  priceRange: "₹₹",
                  currenciesAccepted: "INR",
                  paymentAccepted: "Cash, Credit Card, UPI, Net Banking",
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
                    { "@type": "City", name: "Ghaziabad" },
                    { "@type": "AdministrativeArea", name: "Dasna" },
                    { "@type": "AdministrativeArea", name: "Govindpuram" },
                    { "@type": "AdministrativeArea", name: "Raj Nagar" },
                    { "@type": "AdministrativeArea", name: "Kavi Nagar" },
                    { "@type": "AdministrativeArea", name: "Indirapuram" },
                    { "@type": "City", name: "Noida" },
                    { "@type": "City", name: "Delhi" },
                    { "@type": "Country", name: "India" }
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
        <PromoModal />
        <FloatingContact />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  )
}
