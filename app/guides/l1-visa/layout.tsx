import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Complete L1 Visa Guide 2024 | Intracompany Transfer Process & Requirements',
  description: 'Master the L1 intracompany transfer visa for managers, executives, and specialized knowledge employees. No cap, faster processing, green card path.',
  keywords: [
    'L1 visa guide',
    'L1 intracompany transfer',
    'L1A manager visa',
    'L1B specialized knowledge',
    'L1 visa requirements',
    'L1 application process',
    'L1 blanket petition',
    'multinational company visa',
    'L1 to green card',
    'EB-1C green card',
    'L1 processing time',
    'L1 fees',
    'Form I-129 L1',
    'L1 documents',
    'L2 dependent visa'
  ],
  openGraph: {
    title: 'Complete L1 Visa Guide 2024 | H1BTracker',
    description: 'Master the L1 intracompany transfer visa process for managers, executives, and specialized knowledge employees.',
    url: 'https://h1btracker.com/guides/l1-visa',
    siteName: 'H1BTracker',
    images: [
      {
        url: 'https://h1btracker.com/og-l1-guide.png',
        width: 1200,
        height: 630,
        alt: 'L1 Visa Guide'
      }
    ]
  },
  alternates: {
    canonical: 'https://h1btracker.com/guides/l1-visa'
  }
}

export default function L1GuideLayout({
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
            headline: 'Complete L1 Visa Guide 2024',
            description: 'Master the L1 intracompany transfer visa for managers, executives, and specialized knowledge employees.',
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
              '@id': 'https://h1btracker.com/guides/l1-visa'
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
                  name: 'L1 Visa Guide',
                  item: 'https://h1btracker.com/guides/l1-visa'
                }
              ]
            },
            about: {
              '@type': 'Thing',
              name: 'L1 Visa',
              description: 'US intracompany transfer visa for multinational employees'
            }
          })
        }}
      />
    </>
  )
}