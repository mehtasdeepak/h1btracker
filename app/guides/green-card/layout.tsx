import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Complete Green Card Guide 2024 | Employment & Family Based Permanent Residency',
  description: 'Comprehensive guide to US permanent residency. Learn about EB-1, EB-2, EB-3 employment-based and family-based green card processes, PERM, I-140, I-485.',
  keywords: [
    'green card guide',
    'US permanent residency',
    'employment based green card',
    'family based green card',
    'EB-1 green card',
    'EB-2 green card', 
    'EB-3 green card',
    'PERM labor certification',
    'I-140 petition',
    'I-485 adjustment of status',
    'priority dates',
    'green card processing time',
    'green card fees',
    'consular processing',
    'National Interest Waiver',
    'EB-1C multinational executive'
  ],
  openGraph: {
    title: 'Complete Green Card Guide 2024 | H1BTracker',
    description: 'Master the US permanent residency process with our comprehensive guide covering employment-based and family-based green cards.',
    url: 'https://h1btracker.com/guides/green-card',
    siteName: 'H1BTracker',
    images: [
      {
        url: 'https://h1btracker.com/og-greencard-guide.png',
        width: 1200,
        height: 630,
        alt: 'Green Card Guide'
      }
    ]
  },
  alternates: {
    canonical: 'https://h1btracker.com/guides/green-card'
  }
}

export default function GreenCardGuideLayout({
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
            headline: 'Complete Green Card Guide 2024',
            description: 'Comprehensive guide to US permanent residency covering employment-based and family-based green card processes.',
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
              '@id': 'https://h1btracker.com/guides/green-card'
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
                  name: 'Green Card Guide',
                  item: 'https://h1btracker.com/guides/green-card'
                }
              ]
            },
            about: {
              '@type': 'Thing',
              name: 'Green Card',
              description: 'US permanent residency card for immigrants'
            }
          })
        }}
      />
    </>
  )
}