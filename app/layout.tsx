import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devfordevs.in"),

  title: {
    default: "DevForDevs | Web Development, App Development & IT Training",
    template: "%s | DevForDevs",
  },

  description:
    "DevForDevs provides Web Development, Mobile App Development, UI/UX Design, AI Courses, MERN Stack Training, and Professional IT Services.",

  keywords: [
    "DevForDevs",
    "Web Development",
    "React JS",
    "Next JS",
    "MERN Stack",
    "Node JS",
    "UI UX Design",
    "AI Course",
    "Full Stack Development",
    "IT Training"
  ],

  authors: [{ name: "DevForDevs" }],

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://www.devfordevs.in",
  },

  openGraph: {
    title: "DevForDevs",
    description:
      "Professional Web Development, App Development & IT Training Institute.",

    url: "https://www.devfordevs.in",

    siteName: "DevForDevs",

    images: [
      {
        url: "/favicon-icon.png",
        width: 1200,
        height: 630,
      },
    ],

    locale: "en_IN",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "DevForDevs",
    description:
      "Professional Web Development & IT Training.",

    images: ["/logo.png"],
  },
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
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <PromoModal />
        <FloatingContact />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
    </html>
  )
}
