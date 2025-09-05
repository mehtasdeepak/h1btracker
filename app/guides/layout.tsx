import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'US Visa & Immigration Guides | H1B, L1 & Green Card Guide',
  description: 'Comprehensive guides for H1B visa, L1 visa, and Green Card applications. Step-by-step process, requirements, fees, and timelines for US immigration.',
  keywords: [
    'H1B visa guide',
    'L1 visa guide', 
    'Green card guide',
    'US immigration process',
    'H1B application process',
    'L1 intracompany transfer',
    'employment based green card',
    'family based green card',
    'PERM labor certification',
    'I-140 petition',
    'I-485 adjustment of status',
    'US visa requirements',
    'immigration attorney',
    'USCIS processing times'
  ],
  openGraph: {
    title: 'Complete US Visa & Immigration Guides | H1BTracker',
    description: 'Master the US immigration process with our comprehensive guides for H1B, L1, and Green Card applications.',
    url: 'https://h1btracker.com/guides',
    siteName: 'H1BTracker',
    images: [
      {
        url: 'https://h1btracker.com/og-guides.png',
        width: 1200,
        height: 630,
        alt: 'H1BTracker Visa Guides'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Complete US Visa & Immigration Guides | H1BTracker',
    description: 'Master the US immigration process with our comprehensive guides for H1B, L1, and Green Card applications.',
    images: ['https://h1btracker.com/og-guides.png']
  },
  alternates: {
    canonical: 'https://h1btracker.com/guides'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

export default function GuidesLayout({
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
            '@type': 'WebSite',
            name: 'H1BTracker Visa Guides',
            url: 'https://h1btracker.com/guides',
            description: 'Comprehensive US visa and immigration guides for H1B, L1, and Green Card applications',
            publisher: {
              '@type': 'Organization',
              name: 'H1BTracker',
              url: 'https://h1btracker.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://h1btracker.com/logo.png'
              }
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'H1B Visa Guide',
                  url: 'https://h1btracker.com/guides/h1b-visa'
                },
                {
                  '@type': 'ListItem', 
                  position: 2,
                  name: 'L1 Visa Guide',
                  url: 'https://h1btracker.com/guides/l1-visa'
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'Green Card Guide',
                  url: 'https://h1btracker.com/guides/green-card'
                }
              ]
            }
          })
        }}
      />
    </>
  )
}