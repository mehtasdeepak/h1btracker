import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Help Center | H1BTracker Dashboard Guide & Support',
  description: 'Learn how to use your H1BTracker dashboard, understand analytics charts, progress tracking, color meanings, and all features. Complete user guide.',
  keywords: [
    'H1BTracker help',
    'dashboard guide',
    'how to use H1BTracker',
    'immigration case tracking help',
    'dashboard analytics explained',
    'progress tracking guide',
    'USCIS status tracking help',
    'case tracker user guide',
    'immigration dashboard tutorial',
    'H1B tracking help center'
  ],
  openGraph: {
    title: 'Help Center | H1BTracker Dashboard Guide',
    description: 'Complete guide to using your H1BTracker dashboard, understanding analytics, and tracking your immigration case effectively.',
    url: 'https://h1btracker.com/help',
    siteName: 'H1BTracker',
    images: [
      {
        url: 'https://h1btracker.com/og-help.png',
        width: 1200,
        height: 630,
        alt: 'H1BTracker Help Center'
      }
    ]
  },
  alternates: {
    canonical: 'https://h1btracker.com/help'
  }
}

export default function HelpLayout({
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
            '@type': 'HelpPage',
            name: 'H1BTracker Help Center',
            description: 'Complete guide to using your H1BTracker dashboard and understanding immigration case analytics',
            url: 'https://h1btracker.com/help',
            provider: {
              '@type': 'Organization',
              name: 'H1BTracker',
              url: 'https://h1btracker.com'
            },
            about: {
              '@type': 'SoftwareApplication',
              name: 'H1BTracker Dashboard',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web Browser'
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
                  name: 'Help Center',
                  item: 'https://h1btracker.com/help'
                }
              ]
            }
          })
        }}
      />
    </>
  )
}