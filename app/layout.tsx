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
      "DevForDevs | Website Development Company, App Development & IT Training Institute",
    template: "%s | DevForDevs",
  },

  description:
    "DevForDevs is a leading Website Development Company in India providing Web Development, Mobile App Development, School ERP Software, UI/UX Design, SEO Services, AI Solutions, Digital Marketing and Professional IT Training.",

  applicationName: "DevForDevs",

  keywords: [
    "DevForDevs",
    "Website Development Company",
    "Web Development Company India",
    "Mobile App Development",
    "School ERP Software",
    "ERP Development",
    "Custom Software Development",
    "React JS Development",
    "Next.js Development",
    "Node.js Development",
    "MERN Stack",
    "UI UX Design",
    "SEO Services",
    "Digital Marketing",
    "AI Solutions",
    "IT Training Institute",
    "Programming Courses",
    "Full Stack Development",
  ],

  authors: [
    {
      name: "DevForDevs",
      url: "https://www.devfordevs.in",
    },
  ],

  creator: "DevForDevs",

  publisher: "DevForDevs",

  category: "Technology",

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
      "DevForDevs | Website Development Company, App Development & IT Training",

    description:
      "Professional Website Development, Mobile App Development, School ERP, UI/UX Design, SEO Services and IT Training by DevForDevs.",

    url: "https://www.devfordevs.in",

    siteName: "DevForDevs",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/logo-image.jpg",
        width: 1200,
        height: 630,
        alt: "DevForDevs",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "DevForDevs | Website Development Company",

    description:
      "Professional Website Development, App Development, SEO Services and IT Training.",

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
        {/* SEO Schema */}
        <script
          id="schema-org-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.devfordevs.in/#organization",
                  name: "DevForDevs",
                  url: "https://www.devfordevs.in",
                  logo: "https://www.devfordevs.in/logo-image.jpg",
                  image: "https://www.devfordevs.in/favicon-icon.png",
                  description:
                    "DevForDevs is a Website Development Company providing Web Development, Mobile App Development, School ERP, UI/UX Design, SEO Services and IT Training.",
                  email: "devfordevs001@gmail.com",
                  telephone: "+91-8512889586",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Rafikabad Colony Dasna Ghaziabad Uttar Pradesh",
                    addressLocality: "Ghaziabad",
                    addressRegion: "Uttar Pradesh",
                    postalCode: "201001",
                    addressCountry: "IN",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.devfordevs.in/#website",
                  url: "https://www.devfordevs.in",
                  name: "DevForDevs",
                  description: "Website Development Company, App Development & IT Training Institute",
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
