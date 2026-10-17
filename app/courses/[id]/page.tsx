import { Metadata } from 'next'
import { courses } from '@/lib/courses-data'
import CourseDetailsClient from './course-details-client'

interface PageProps {
  params: Promise<{ id: string }>
}

// Pre-render all course pages statically for search engine indexing
export async function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }))
}

// SEO Dynamic Metadata Resolution with Ghaziabad targeting
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return {
      title: 'Course Not Found | DevForDevs Academy Ghaziabad',
      description: 'The requested IT course could not be found. Explore our full course catalog in Ghaziabad.',
    }
  }

  const siteUrl = 'https://www.devfordevs.in'
  const pageUrl = `${siteUrl}/courses/${course.id}`
  const pageTitle = `${course.title} in Ghaziabad | DevForDevs IT Academy`
  const pageDescription = `${course.description} Enroll in the best ${course.title} in Ghaziabad with DevForDevs. 100% practical training, real client projects, and placement assistance.`

  const localKeywords = [
    `${course.title.toLowerCase()} in ghaziabad`,
    `${course.category.toLowerCase()} training in ghaziabad`,
    `best ${course.title.toLowerCase()} institute ghaziabad`,
    "it training institute in ghaziabad",
    "web development course in ghaziabad",
    "app development course in ghaziabad",
    "coding classes in dasna ghaziabad",
    "placement assistance it courses ghaziabad",
    "devfordevs academy"
  ]

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: localKeywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      siteName: "DevForDevs IT Academy",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/logo-image.jpg",
          width: 1200,
          height: 630,
          alt: `${course.title} - DevForDevs Ghaziabad`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: ["/logo-image.jpg"],
    },
  }
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { id } = await params
  const course = courses.find((c) => c.id === id)

  const siteUrl = 'https://www.devfordevs.in'

  const courseSchema = course
    ? {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: `${course.title} in Ghaziabad`,
        description: course.longDescription || course.description,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'DevForDevs IT Academy',
          url: siteUrl,
          telephone: '+91-8512889586',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Rafikabad Colony, Dasna',
            addressLocality: 'Ghaziabad',
            addressRegion: 'Uttar Pradesh',
            postalCode: '201001',
            addressCountry: 'IN',
          },
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Blended',
          courseWorkload: course.duration,
          location: 'Ghaziabad, Uttar Pradesh, India',
        },
        syllabusSections: course.syllabus?.map((s) => ({
          '@type': 'Syllabus',
          name: `${s.week}: ${s.title}`,
          description: s.topics.join(', '),
        })),
        educationalCredentialAwarded: 'Certificate of Completion & Portfolio Showreel',
        occupationalCredentialAwarded: `${course.title} Specialist`,
      }
    : null

  return (
    <>
      {courseSchema && (
        <script
          id={`schema-course-${id}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
        />
      )}
      <CourseDetailsClient courseId={id} />
    </>
  )
}
