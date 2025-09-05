'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  BookOpen, 
  Clock, 
  Users, 
  Search, 
  ArrowRight, 
  FileText,
  Globe,
  Building2,
  GraduationCap,
  CheckCircle,
  Calendar,
  DollarSign
} from 'lucide-react'

const guideCategories = [
  {
    id: 'h1b',
    title: 'H1B Visa Guide',
    description: 'Complete guide to H1B specialty occupation visa application, lottery system, and renewal process',
    icon: Building2,
    color: 'bg-blue-500',
    difficulty: 'Intermediate',
    readTime: '15 min',
    popular: true,
    topics: ['Application Process', 'Lottery System', 'H1B Transfer', 'Extensions', 'Requirements'],
    href: '/guides/h1b-visa'
  },
  {
    id: 'l1',
    title: 'L1 Visa Guide', 
    description: 'L1 intracompany transfer visa for managers, executives, and specialized knowledge employees',
    icon: Globe,
    color: 'bg-green-500',
    difficulty: 'Advanced',
    readTime: '12 min',
    popular: false,
    topics: ['L1A Manager', 'L1B Specialist', 'Blanket L1', 'Requirements', 'Green Card Path'],
    href: '/guides/l1-visa'
  },
  {
    id: 'green-card',
    title: 'Green Card Guide',
    description: 'Comprehensive guide to US permanent residency through employment, family, and other pathways',
    icon: GraduationCap,
    color: 'bg-emerald-500', 
    difficulty: 'Advanced',
    readTime: '20 min',
    popular: true,
    topics: ['EB Categories', 'PERM Process', 'I-140 Filing', 'Priority Dates', 'Adjustment of Status'],
    href: '/guides/green-card'
  }
]

const quickLinks = [
  { title: 'USCIS Processing Times', href: 'https://egov.uscis.gov/processing-times/', external: true },
  { title: 'Visa Bulletin', href: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html', external: true },
  { title: 'Premium Processing', href: 'https://www.uscis.gov/forms/how-do-i-use-premium-processing-service', external: true },
  { title: 'Case Status Check', href: 'https://egov.uscis.gov/casestatus/landing.do', external: true },
  { title: 'Form Downloads', href: 'https://www.uscis.gov/forms', external: true },
  { title: 'Fee Calculator', href: 'https://www.uscis.gov/forms/our-fees', external: true }
]

export default function GuidesPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredGuides = guideCategories.filter(guide =>
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.topics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">H1BTracker Guides</span>
            </Link>
            <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 font-medium">
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            US Visa & Immigration
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Guides</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive step-by-step guides for H1B visa, L1 visa, and Green Card applications. 
            Master the US immigration process with expert insights and practical resources.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search guides, topics, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg"
            />
          </div>
        </div>

        {/* Guide Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredGuides.map((guide) => {
            const IconComponent = guide.icon
            return (
              <Card key={guide.id} className="group hover:shadow-xl transition-all duration-300 border-gray-200 hover:border-gray-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${guide.color} p-3 rounded-lg`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex items-center space-x-2">
                      {guide.popular && (
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          Popular
                        </Badge>
                      )}
                      <Badge variant="outline">{guide.difficulty}</Badge>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                    {guide.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {guide.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{guide.readTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FileText className="h-4 w-4" />
                      <span>{guide.topics.length} topics</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-6">
                    {guide.topics.slice(0, 3).map((topic) => (
                      <Badge key={topic} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                    {guide.topics.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{guide.topics.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <Link href={guide.href}>
                    <Button className="w-full group-hover:bg-blue-700 transition-colors">
                      Start Reading
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Links Section */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Reference Links</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <span className="font-medium text-gray-900 group-hover:text-blue-600">
                  {link.title}
                </span>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </a>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Step-by-Step Process</h3>
            <p className="text-gray-600">
              Detailed walkthroughs for every stage of your visa application with actionable checklists.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Current Requirements</h3>
            <p className="text-gray-600">
              Up-to-date information on fees, processing times, and policy changes for 2024.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Resources</h3>
            <p className="text-gray-600">
              Links to official forms, legal resources, and community discussions for additional support.
            </p>
          </div>
        </div>
      </div>
      
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'US Visa & Immigration Guides',
            description: 'Comprehensive step-by-step guides for H1B visa, L1 visa, and Green Card applications',
            url: 'https://h1btracker.com/guides',
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: 3,
              itemListElement: [
                {
                  '@type': 'Article',
                  '@id': 'https://h1btracker.com/guides/h1b-visa',
                  name: 'Complete H1B Visa Guide',
                  headline: 'Complete H1B Visa Guide 2024',
                  description: 'Complete guide to H1B specialty occupation visa application, lottery system, and renewal process',
                  url: 'https://h1btracker.com/guides/h1b-visa',
                  author: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  publisher: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  dateModified: new Date().toISOString(),
                  mainEntityOfPage: 'https://h1btracker.com/guides/h1b-visa'
                },
                {
                  '@type': 'Article',
                  '@id': 'https://h1btracker.com/guides/l1-visa',
                  name: 'Complete L1 Visa Guide',
                  headline: 'Complete L1 Visa Guide 2024',
                  description: 'L1 intracompany transfer visa for managers, executives, and specialized knowledge employees',
                  url: 'https://h1btracker.com/guides/l1-visa',
                  author: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  publisher: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  dateModified: new Date().toISOString(),
                  mainEntityOfPage: 'https://h1btracker.com/guides/l1-visa'
                },
                {
                  '@type': 'Article',
                  '@id': 'https://h1btracker.com/guides/green-card',
                  name: 'Complete Green Card Guide',
                  headline: 'Complete Green Card Guide 2024',
                  description: 'Comprehensive guide to US permanent residency through employment, family, and other pathways',
                  url: 'https://h1btracker.com/guides/green-card',
                  author: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  publisher: {
                    '@type': 'Organization',
                    name: 'H1BTracker'
                  },
                  dateModified: new Date().toISOString(),
                  mainEntityOfPage: 'https://h1btracker.com/guides/green-card'
                }
              ]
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
                }
              ]
            }
          })
        }}
      />
    </div>
  )
}