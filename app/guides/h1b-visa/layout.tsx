import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Complete H1B Visa Guide 2024 | Application Process, Lottery & Requirements',
  description: 'Master the H1B specialty occupation visa process. Complete guide covering application, lottery system, fees, timeline, and requirements. Updated for 2024.',
  keywords: [
    'H1B visa guide',
    'H1B application process', 
    'H1B lottery system',
    'H1B requirements',
    'H1B fees 2024',
    'H1B processing time',
    'H1B specialty occupation',
    'H1B transfer',
    'H1B extension',
    'H1B documents',
    'USCIS H1B',
    'H1B cap',
    'premium processing H1B',
    'Labor Condition Application',
    'Form I-129'
  ],
  openGraph: {
    title: 'Complete H1B Visa Guide 2024 | H1BTracker',
    description: 'Master the H1B specialty occupation visa process with our comprehensive guide covering application, lottery, and requirements.',
    url: 'https://h1btracker.com/guides/h1b-visa',
    siteName: 'H1BTracker',
    images: [
      {
        url: 'https://h1btracker.com/og-h1b-guide.png',
        width: 1200,
        height: 630,
        alt: 'H1B Visa Guide'
      }
    ]
  },
  alternates: {
    canonical: 'https://h1btracker.com/guides/h1b-visa'
  }
}

export default function H1BGuideLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Complete H1B Visa Guide 2024',
            description: 'Master the H1B specialty occupation visa process. Complete guide covering application, lottery system, fees, timeline, and requirements.',
            author: {
              '@type': 'Organization',
              name: 'H1BTracker'
            },
            publisher: {
              '@type': 'Organization',
              name: 'H1BTracker',
              logo: {
                '@type': 'ImageObject',
                url: 'https://h1btracker.com/logo.png'
              }
            },
            datePublished: '2024-01-01',
            dateModified: new Date().toISOString(),
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': 'https://h1btracker.com/guides/h1b-visa'
            },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://h1btracker.com'
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Guides',
                  item: 'https://h1btracker.com/guides'
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'H1B Visa Guide',
                  item: 'https://h1btracker.com/guides/h1b-visa'
                }
              ]
            },
            about: {
              '@type': 'Thing',
              name: 'H1B Visa',
              description: 'US specialty occupation visa for skilled workers'
            }
          })
        }}
      />
    </>
  )
}