'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  Clock, 
  DollarSign, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  ExternalLink,
  Award,
  Calendar,
  Users,
  TrendingUp,
  BookOpen,
  Building2,
  UserCheck,
  Heart,
  GraduationCap,
  Star,
  MapPin,
  Briefcase,
  Globe
} from 'lucide-react'

const tableOfContents = [
  { id: 'overview', title: 'Green Card Overview', icon: BookOpen },
  { id: 'categories', title: 'Green Card Categories', icon: Award },
  { id: 'employment', title: 'Employment-Based Process', icon: Briefcase },
  { id: 'family', title: 'Family-Based Process', icon: Heart },
  { id: 'priority-dates', title: 'Priority Dates & Wait Times', icon: Calendar },
  { id: 'perm', title: 'PERM Labor Certification', icon: FileText },
  { id: 'i140', title: 'I-140 Petition', icon: Building2 },
  { id: 'adjustment', title: 'Adjustment of Status', icon: UserCheck },
  { id: 'fees', title: 'Fees & Costs', icon: DollarSign },
  { id: 'timeline', title: 'Processing Timeline', icon: Clock },
  { id: 'resources', title: 'Resources & Links', icon: ExternalLink }
]

const keyStats = [
  { label: 'Annual Limit', value: '~1.4M', description: 'Total green cards issued annually' },
  { label: 'Employment-Based', value: '140,000', description: 'EB category annual limit' },
  { label: 'Family-Based', value: '480,000', description: 'Family category annual limit' },
  { label: 'Average Wait', value: '2-10 years', description: 'Varies by category and country' }
]

const greenCardCategories = [
  {
    category: 'Employment-Based (EB)',
    annual_limit: '140,000',
    description: 'For individuals with job offers or extraordinary abilities',
    subcategories: [
      {
        code: 'EB-1',
        title: 'Priority Workers',
        limit: '40,000',
        wait_time: 'Current',
        types: ['Extraordinary ability', 'Outstanding researchers', 'Multinational executives (L1A)'],
        self_petition: true,
        labor_cert: false
      },
      {
        code: 'EB-2',
        title: 'Advanced Degree Professionals',
        limit: '40,000',
        wait_time: '2-10 years',
        types: ['Advanced degree', 'Exceptional ability', 'National Interest Waiver'],
        self_petition: 'NIW only',
        labor_cert: 'Usually required'
      },
      {
        code: 'EB-3',
        title: 'Skilled Workers & Professionals',
        limit: '40,000',
        wait_time: '3-8 years',
        types: ['Professional workers', 'Skilled workers', 'Other workers'],
        self_petition: false,
        labor_cert: true
      },
      {
        code: 'EB-4',
        title: 'Special Immigrants',
        limit: '10,000',
        wait_time: 'Varies',
        types: ['Religious workers', 'Special immigrants', 'Afghanistan/Iraq nationals'],
        self_petition: 'Sometimes',
        labor_cert: false
      },
      {
        code: 'EB-5',
        title: 'Investors',
        limit: '10,000',
        wait_time: '5+ years',
        types: ['Direct investment', 'Regional center investment'],
        self_petition: true,
        labor_cert: false
      }
    ]
  },
  {
    category: 'Family-Based (FB)',
    annual_limit: '480,000',
    description: 'For relatives of US citizens and permanent residents',
    subcategories: [
      {
        code: 'IR',
        title: 'Immediate Relatives',
        limit: 'Unlimited',
        wait_time: '8-24 months',
        types: ['Spouse of US citizen', 'Unmarried child under 21', 'Parent of US citizen (21+)'],
        sponsor: 'US Citizen only'
      },
      {
        code: 'F1',
        title: 'Unmarried Sons/Daughters',
        limit: '23,400',
        wait_time: '7-22 years',
        types: ['Unmarried adult children of US citizens'],
        sponsor: 'US Citizen'
      },
      {
        code: 'F2A',
        title: 'Spouse/Minor Children of LPR',
        limit: '87,900',
        wait_time: '2-3 years',
        types: ['Spouse of green card holder', 'Unmarried child under 21'],
        sponsor: 'Green Card Holder'
      },
      {
        code: 'F2B',
        title: 'Unmarried Adult Children of LPR',
        limit: '26,300',
        wait_time: '5-7 years',
        types: ['Unmarried adult children of green card holders'],
        sponsor: 'Green Card Holder'
      },
      {
        code: 'F3',
        title: 'Married Sons/Daughters',
        limit: '23,400',
        wait_time: '8-22 years',
        types: ['Married children of US citizens'],
        sponsor: 'US Citizen'
      },
      {
        code: 'F4',
        title: 'Siblings',
        limit: '65,000',
        wait_time: '10-24 years',
        types: ['Brothers and sisters of US citizens'],
        sponsor: 'US Citizen (21+)'
      }
    ]
  }
]

const employmentProcess = [
  {
    step: 1,
    title: 'PERM Labor Certification',
    description: 'Test the US job market to ensure no qualified US workers available',
    timeline: '6-18 months',
    cost: '$3,000 - $10,000',
    required_for: ['EB-2 (most cases)', 'EB-3'],
    not_required_for: ['EB-1', 'EB-2 NIW', 'EB-4', 'EB-5'],
    details: [
      'Employer determines prevailing wage',
      'Recruitment process (advertisements, job postings)',
      'File ETA Form 9089 with Department of Labor',
      'DOL review and certification (if approved)'
    ]
  },
  {
    step: 2,
    title: 'I-140 Immigrant Petition',
    description: 'USCIS petition establishing eligibility for employment-based green card',
    timeline: '4-15 months',
    cost: '$700 - $3,200',
    required_for: ['All EB categories'],
    details: [
      'File Form I-140 with USCIS',
      'Include approved PERM (if required)',
      'Provide evidence of qualifications',
      'Employer or self-petition (depending on category)'
    ]
  },
  {
    step: 3,
    title: 'Priority Date & Visa Availability',
    description: 'Wait for priority date to become current based on country and category',
    timeline: '0-10+ years (varies widely)',
    cost: 'No cost (waiting period)',
    required_for: ['All EB categories (except sometimes EB-1)'],
    details: [
      'Priority date established (PERM filing date or I-140 filing)',
      'Monitor monthly Visa Bulletin',
      'Wait time varies by country of birth and EB category',
      'Can file I-485 when priority date is current'
    ]
  },
  {
    step: 4,
    title: 'Adjustment of Status (I-485)',
    description: 'Apply to adjust status to permanent resident while in US',
    timeline: '6-24 months',
    cost: '$1,000 - $2,500',
    required_for: ['Applicants in the US'],
    alternative: 'Consular processing (if abroad)',
    details: [
      'File Form I-485 when priority date is current',
      'Include medical examination',
      'Biometrics appointment',
      'Interview (if required)',
      'Approval and green card production'
    ]
  }
]

const familyProcess = [
  {
    step: 1,
    title: 'File I-130 Petition',
    description: 'US citizen or permanent resident files petition for relative',
    timeline: '6-24 months',
    cost: '$535 - $750',
    details: [
      'US citizen or LPR sponsor files Form I-130',
      'Establish relationship with beneficiary',
      'Provide supporting documentation',
      'USCIS approval creates priority date'
    ]
  },
  {
    step: 2,
    title: 'Wait for Priority Date',
    description: 'Wait for visa to become available based on category',
    timeline: '0-22 years (varies by category)',
    cost: 'No cost (waiting period)',
    details: [
      'Immediate relatives (no wait)',
      'Other categories: wait per monthly Visa Bulletin',
      'Priority date = I-130 filing date',
      'Can file I-485 when current'
    ]
  },
  {
    step: 3,
    title: 'Adjustment of Status or Consular Processing',
    description: 'Apply for green card when priority date is current',
    timeline: '6-18 months',
    cost: '$1,000 - $1,500',
    details: [
      'File I-485 (if in US) or DS-260 (if abroad)',
      'Medical examination required',
      'Biometrics and interview',
      'Background checks and verification'
    ]
  }
]

const priorityDatesInfo = [
  {
    country: 'All Other Countries',
    eb1: 'Current',
    eb2: 'Current',
    eb3: '01JAN22',
    description: 'Most countries have reasonable wait times'
  },
  {
    country: 'China',
    eb1: 'Current',
    eb2: '01JUL19',
    eb3: '15MAY19',
    description: 'Significant backlogs in EB-2 and EB-3'
  },
  {
    country: 'India',
    eb1: '01MAY22',
    eb2: '01APR12',
    eb3: '15JAN12',
    description: 'Longest wait times due to high demand'
  },
  {
    country: 'Mexico',
    eb1: 'Current',
    eb2: 'Current',
    eb3: '15SEP22',
    description: 'Generally favorable except EB-3'
  }
]

const permSteps = [
  {
    phase: 'Pre-Filing',
    duration: '2-6 months',
    activities: [
      'Determine prevailing wage through surveys or OES',
      'Prepare job description and requirements',
      'Post internal notice for 10 business days',
      'Place print advertisement in newspaper'
    ]
  },
  {
    phase: 'Recruitment',
    duration: '2-6 months',
    activities: [
      'Post job on state workforce agency website (30 days)',
      'Conduct additional recruitment (2 more methods)',
      'Review and document all applications received',
      'Prepare recruitment report with good faith analysis'
    ]
  },
  {
    phase: 'Filing',
    duration: '6-18 months',
    activities: [
      'File ETA Form 9089 within 180 days of recruitment',
      'DOL processing and review',
      'Respond to any audit requests',
      'Receive certification or denial decision'
    ]
  }
]

const adjustmentBenefits = [
  'Remain in US during processing',
  'Apply for work authorization (EAD)',
  'Apply for travel document (advance parole)',
  'Include spouse and unmarried children under 21',
  'No need for consular interview (usually)'
]

const consularBenefits = [
  'Often faster processing',
  'No need to maintain status in US',
  'Can handle complex cases more easily',
  'Definitive interview process',
  'Clear timeline once scheduled'
]

const feeBreakdown = [
  { process: 'PERM Labor Certification', government_fee: '$0', attorney_fee: '$3,000-$8,000', total: '$3,000-$8,000', notes: 'Required for most EB-2 and EB-3 cases' },
  { process: 'I-140 Petition', government_fee: '$700', attorney_fee: '$2,000-$5,000', total: '$2,700-$5,700', notes: 'Required for all employment-based cases' },
  { process: 'I-485 Adjustment of Status', government_fee: '$1,440', attorney_fee: '$1,500-$4,000', total: '$2,940-$5,440', notes: 'Per person (includes EAD and AP)' },
  { process: 'I-130 Family Petition', government_fee: '$535', attorney_fee: '$1,000-$3,000', total: '$1,535-$3,535', notes: 'Family-based cases' },
  { process: 'Consular Processing', government_fee: '$325', attorney_fee: '$1,000-$2,500', total: '$1,325-$2,825', notes: 'If processing abroad' },
  { process: 'Medical Examination', government_fee: '$200-$500', attorney_fee: '$0', total: '$200-$500', notes: 'Required for all applicants' }
]

const externalResources = [
  {
    category: 'Official Government Resources',
    links: [
      { title: 'USCIS Green Card Page', url: 'https://www.uscis.gov/green-card', description: 'Official USCIS green card information' },
      { title: 'Visa Bulletin', url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html', description: 'Monthly priority date updates' },
      { title: 'PERM Program (DOL)', url: 'https://www.foreignlaborcert.doleta.gov/perm.cfm', description: 'Department of Labor PERM information' },
      { title: 'National Visa Center', url: 'https://nvc.state.gov/', description: 'Consular processing information' }
    ]
  },
  {
    category: 'Forms and Applications',
    links: [
      { title: 'Form I-140', url: 'https://www.uscis.gov/i-140', description: 'Employment-based immigrant petition' },
      { title: 'Form I-485', url: 'https://www.uscis.gov/i-485', description: 'Application for adjustment of status' },
      { title: 'Form I-130', url: 'https://www.uscis.gov/i-130', description: 'Family-based immigrant petition' },
      { title: 'ETA Form 9089', url: 'https://www.foreignlaborcert.doleta.gov/pdf/ETA_Form_9089.pdf', description: 'PERM labor certification application' }
    ]
  },
  {
    category: 'Legal and Professional Resources',
    links: [
      { title: 'AILA (Immigration Lawyers)', url: 'https://www.aila.org/', description: 'Find qualified immigration attorneys' },
      { title: 'Nolo Immigration Center', url: 'https://www.nolo.com/legal-encyclopedia/immigration', description: 'Self-help legal resources' },
      { title: 'SHRM Immigration Resources', url: 'https://www.shrm.org/topics-tools/topics/global-hr/immigration', description: 'HR and employer resources' }
    ]
  }
]

export default function GreenCardGuide() {
  const [activeSection, setActiveSection] = useState('overview')
  const [activeCategory, setActiveCategory] = useState('Employment-Based (EB)')

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/guides" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Guides</span>
            </Link>
            <div className="text-sm text-gray-500">
              <Clock className="h-4 w-4 inline mr-1" />
              20 min read
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Table of Contents</h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => {
                    const IconComponent = item.icon
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                          activeSection === item.id 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                        <span>{item.title}</span>
                      </button>
                    )
                  })}
                </nav>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Hero Section */}
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-emerald-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Complete Green Card Guide
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Your comprehensive guide to US permanent residency. Learn about employment-based and family-based 
                green card processes, timelines, and requirements for 2024.
              </p>
              
              {/* Key Stats */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {keyStats.map((stat, index) => (
                  <Card key={index} className="p-4 text-center">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">{stat.value}</div>
                    <div className="font-medium text-gray-900 mb-1">{stat.label}</div>
                    <div className="text-sm text-gray-500">{stat.description}</div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Overview Section */}
            <section id="overview">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <BookOpen className="h-8 w-8 mr-3 text-emerald-600" />
                  Green Card Overview
                </h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-700 mb-6">
                    A green card grants permanent residency in the United States, allowing you to live and work 
                    permanently while maintaining a path to US citizenship. There are several pathways to obtain 
                    a green card, with employment-based and family-based being the most common.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Green Card Benefits</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Permanent residence in the United States</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Work authorization for any employer</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Travel freely in and out of the US</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Eligible to apply for US citizenship after 5 years</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Sponsor relatives for green cards</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Access to federal benefits and programs</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Main Pathways</h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h5 className="font-semibold text-blue-900 mb-1">Employment-Based</h5>
                          <p className="text-blue-800 text-sm">Through job offers, extraordinary abilities, or investment</p>
                        </div>
                        <div className="p-4 bg-pink-50 rounded-lg">
                          <h5 className="font-semibold text-pink-900 mb-1">Family-Based</h5>
                          <p className="text-pink-800 text-sm">Through US citizen or permanent resident relatives</p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <h5 className="font-semibold text-purple-900 mb-1">Other Categories</h5>
                          <p className="text-purple-800 text-sm">Diversity lottery, asylum, refugee status</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-emerald-600 mt-1 mr-3" />
                      <div>
                        <h4 className="font-semibold text-emerald-900 mb-2">Important: Annual Limits and Wait Times</h4>
                        <p className="text-emerald-800">
                          Most green card categories have annual numerical limits, creating wait times that vary by category 
                          and country of birth. Citizens of India and China typically face the longest waits for employment-based categories.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Categories Section */}
            <section id="categories">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Award className="h-8 w-8 mr-3 text-yellow-600" />
                  Green Card Categories
                </h2>
                
                <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="Employment-Based (EB)">Employment-Based</TabsTrigger>
                    <TabsTrigger value="Family-Based (FB)">Family-Based</TabsTrigger>
                  </TabsList>
                  
                  {greenCardCategories.map((category) => (
                    <TabsContent key={category.category} value={category.category} className="mt-6">
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{category.category}</h3>
                            <p className="text-gray-600">{category.description}</p>
                          </div>
                          <Badge variant="secondary" className="text-lg px-3 py-1">
                            {category.annual_limit} annually
                          </Badge>
                        </div>
                        
                        <div className="grid gap-4">
                          {category.subcategories.map((sub, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg p-6">
                              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900">
                                    {sub.code}: {sub.title}
                                  </h4>
                                  {sub.limit && (
                                    <p className="text-gray-600 text-sm">Annual limit: {sub.limit}</p>
                                  )}
                                </div>
                                <div className="flex items-center space-x-2 mt-2 md:mt-0">
                                  <Badge variant="outline" className="whitespace-nowrap">
                                    {sub.wait_time}
                                  </Badge>
                                  {sub.self_petition && (
                                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                                      {typeof sub.self_petition === 'string' ? sub.self_petition : 'Self-petition OK'}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <h5 className="font-medium text-gray-900 mb-2">Includes:</h5>
                                  <ul className="space-y-1 text-sm text-gray-700">
                                    {sub.types.map((type, typeIndex) => (
                                      <li key={typeIndex} className="flex items-start">
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                        <span>{type}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div className="space-y-2 text-sm">
                                  {sub.labor_cert !== undefined && (
                                    <div className="flex items-center space-x-2">
                                      <span className="font-medium text-gray-900">Labor Certification:</span>
                                      <Badge variant={sub.labor_cert === false ? 'secondary' : 'outline'} className="text-xs">
                                        {sub.labor_cert === false ? 'Not Required' : 
                                         sub.labor_cert === true ? 'Required' : sub.labor_cert}
                                      </Badge>
                                    </div>
                                  )}
                                  {sub.sponsor && (
                                    <div className="flex items-center space-x-2">
                                      <span className="font-medium text-gray-900">Sponsor:</span>
                                      <span className="text-gray-600">{sub.sponsor}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </Card>
            </section>

            {/* Employment Section */}
            <section id="employment">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Briefcase className="h-8 w-8 mr-3 text-blue-600" />
                  Employment-Based Process
                </h2>
                <div className="space-y-8">
                  <p className="text-lg text-gray-700">
                    The employment-based green card process typically involves multiple steps and can take several years. 
                    The exact process depends on your EB category and country of birth.
                  </p>
                  
                  <div className="space-y-6">
                    {employmentProcess.map((step, index) => (
                      <div key={index} className="relative">
                        {index < employmentProcess.length - 1 && (
                          <div className="absolute left-6 top-16 w-px h-32 bg-gray-200"></div>
                        )}
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-bold">{step.step}</span>
                          </div>
                          <div className="flex-1 bg-gray-50 rounded-lg p-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                              <h4 className="text-xl font-semibold text-gray-900">{step.title}</h4>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2 lg:mt-0">
                                <span className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {step.timeline}
                                </span>
                                <span className="flex items-center">
                                  <DollarSign className="h-4 w-4 mr-1" />
                                  {step.cost}
                                </span>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 mb-4">{step.description}</p>
                            
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              {step.required_for && (
                                <div>
                                  <h5 className="font-medium text-green-900 mb-2">Required for:</h5>
                                  <ul className="text-sm space-y-1">
                                    {step.required_for.map((req, reqIndex) => (
                                      <li key={reqIndex} className="flex items-start">
                                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                                        <span className="text-gray-700">{req}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              
                              {step.not_required_for && (
                                <div>
                                  <h5 className="font-medium text-gray-900 mb-2">Not required for:</h5>
                                  <ul className="text-sm space-y-1">
                                    {step.not_required_for.map((notReq, notReqIndex) => (
                                      <li key={notReqIndex} className="flex items-start">
                                        <div className="w-4 h-4 mt-0.5 mr-2 flex-shrink-0 flex items-center justify-center">
                                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                        </div>
                                        <span className="text-gray-700">{notReq}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                            
                            <ul className="space-y-2">
                              {step.details.map((detail, detailIndex) => (
                                <li key={detailIndex} className="flex items-start">
                                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                  <span className="text-gray-700">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </section>

            {/* Family Section */}
            <section id="family">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Heart className="h-8 w-8 mr-3 text-pink-600" />
                  Family-Based Process
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Family-based green cards allow US citizens and permanent residents to sponsor certain relatives. 
                    The process is generally simpler than employment-based but can involve significant wait times.
                  </p>
                  
                  <div className="space-y-6">
                    {familyProcess.map((step, index) => (
                      <div key={index} className="relative">
                        {index < familyProcess.length - 1 && (
                          <div className="absolute left-6 top-16 w-px h-24 bg-gray-200"></div>
                        )}
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                            <span className="text-pink-600 font-bold">{step.step}</span>
                          </div>
                          <div className="flex-1 bg-gray-50 rounded-lg p-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                              <h4 className="text-xl font-semibold text-gray-900">{step.title}</h4>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {step.timeline}
                                </span>
                                <span className="flex items-center">
                                  <DollarSign className="h-4 w-4 mr-1" />
                                  {step.cost}
                                </span>
                              </div>
                            </div>
                            <p className="text-gray-700 mb-4">{step.description}</p>
                            <ul className="space-y-2">
                              {step.details.map((detail, detailIndex) => (
                                <li key={detailIndex} className="flex items-start">
                                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                  <span className="text-gray-700">{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </section>

            {/* Priority Dates Section */}
            <section id="priority-dates">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="h-8 w-8 mr-3 text-orange-600" />
                  Priority Dates & Wait Times
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Priority dates determine when you can apply for your green card. They're based on when your initial 
                    petition was filed and vary significantly by country and category.
                  </p>
                  
                  <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                    <h4 className="font-semibold text-orange-900 mb-3">Current Priority Dates (Employment-Based)</h4>
                    <p className="text-orange-800 text-sm mb-4">Sample dates as of December 2024 - check monthly Visa Bulletin for current information</p>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-orange-200">
                            <th className="text-left py-2 px-3 font-semibold text-orange-900">Country</th>
                            <th className="text-left py-2 px-3 font-semibold text-orange-900">EB-1</th>
                            <th className="text-left py-2 px-3 font-semibold text-orange-900">EB-2</th>
                            <th className="text-left py-2 px-3 font-semibold text-orange-900">EB-3</th>
                            <th className="text-left py-2 px-3 font-semibold text-orange-900">Wait Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          {priorityDatesInfo.map((country, index) => (
                            <tr key={index} className="border-b border-orange-100">
                              <td className="py-2 px-3 font-medium text-orange-900">{country.country}</td>
                              <td className="py-2 px-3 text-orange-800">{country.eb1}</td>
                              <td className="py-2 px-3 text-orange-800">{country.eb2}</td>
                              <td className="py-2 px-3 text-orange-800">{country.eb3}</td>
                              <td className="py-2 px-3 text-orange-700 text-xs">{country.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">How Priority Dates Work</h4>
                      <ul className="text-blue-800 space-y-1 text-sm">
                        <li>• Priority date = petition filing date (PERM or I-140)</li>
                        <li>• Must be "current" to file I-485 or get consular interview</li>
                        <li>• Check monthly Visa Bulletin for updates</li>
                        <li>• Can file I-485 early if "dates for filing" are current</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h4 className="font-semibold text-red-900 mb-2">Per-Country Limits</h4>
                      <ul className="text-red-800 space-y-1 text-sm">
                        <li>• No country can receive >7% of total green cards</li>
                        <li>• Creates backlogs for high-demand countries</li>
                        <li>• India and China face longest waits</li>
                        <li>• Consider alternative pathways if possible</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* PERM Section */}
            <section id="perm">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="h-8 w-8 mr-3 text-indigo-600" />
                  PERM Labor Certification
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    PERM (Program Electronic Review Management) is the system for obtaining labor certification, 
                    required for most EB-2 and EB-3 green card applications.
                  </p>
                  
                  <div className="space-y-6">
                    {permSteps.map((phase, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900">{phase.phase}</h4>
                          <Badge variant="outline">{phase.duration}</Badge>
                        </div>
                        <ul className="space-y-2">
                          {phase.activities.map((activity, actIndex) => (
                            <li key={actIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-indigo-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700">{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-3">PERM Requirements</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-yellow-800">
                      <ul className="space-y-1 text-sm">
                        <li>• Job must require at least 2 years experience or education</li>
                        <li>• Position must be permanent and full-time</li>
                        <li>• Employer must pay prevailing wage</li>
                        <li>• Must test US job market through recruitment</li>
                      </ul>
                      <ul className="space-y-1 text-sm">
                        <li>• No qualified US workers should be available</li>
                        <li>• Job requirements must be justified by business need</li>
                        <li>• Cannot be tailored specifically for foreign worker</li>
                        <li>• Employer must have ability to pay wage</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* I-140 Section */}
            <section id="i140">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Building2 className="h-8 w-8 mr-3 text-purple-600" />
                  I-140 Immigrant Petition
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Form I-140 is the immigrant petition for employment-based green cards. It establishes that you 
                    qualify for the specific EB category and creates your priority date.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">I-140 Benefits</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Establishes priority date for green card</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Allows H1B extensions beyond 6 years</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Spouse eligible for H4 EAD</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Can port to new employer with same/similar job</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Priority date retention if properly filed</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Required Documents</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Approved PERM certificate (if required)</li>
                        <li>• Evidence of qualifying education/experience</li>
                        <li>• Job offer letter and job description</li>
                        <li>• Company financial documents</li>
                        <li>• Beneficiary's passport and credentials</li>
                        <li>• Previous approvals (if applicable)</li>
                        <li>• Supporting evidence for EB category</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-3">I-140 Processing Options</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-purple-900 mb-2">Regular Processing</h5>
                        <ul className="text-purple-800 space-y-1 text-sm">
                          <li>• 4-15 months processing time</li>
                          <li>• $700 filing fee</li>
                          <li>• May receive Request for Evidence (RFE)</li>
                          <li>• No processing time guarantee</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-purple-900 mb-2">Premium Processing</h5>
                        <ul className="text-purple-800 space-y-1 text-sm">
                          <li>• 15 calendar days processing</li>
                          <li>• Additional $2,500 fee</li>
                          <li>• Decision or RFE within 15 days</li>
                          <li>• Can be requested anytime</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Adjustment Section */}
            <section id="adjustment">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <UserCheck className="h-8 w-8 mr-3 text-teal-600" />
                  Adjustment of Status (I-485)
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Adjustment of Status allows you to apply for a green card while remaining in the United States. 
                    This is available when your priority date is current and you're in valid status.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-teal-50 rounded-lg border border-teal-200">
                      <h4 className="font-semibold text-teal-900 mb-3 flex items-center">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Adjustment of Status Benefits
                      </h4>
                      <ul className="text-teal-800 space-y-2 text-sm">
                        {adjustmentBenefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                        <Globe className="h-5 w-5 mr-2" />
                        Consular Processing Benefits
                      </h4>
                      <ul className="text-blue-800 space-y-2 text-sm">
                        {consularBenefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-4">I-485 Application Includes:</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Briefcase className="h-6 w-6 text-green-600" />
                        </div>
                        <h5 className="font-medium text-gray-900 mb-1">Work Authorization</h5>
                        <p className="text-sm text-gray-600">Employment Authorization Document (EAD)</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <MapPin className="h-6 w-6 text-blue-600" />
                        </div>
                        <h5 className="font-medium text-gray-900 mb-1">Travel Document</h5>
                        <p className="text-sm text-gray-600">Advance Parole for international travel</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Users className="h-6 w-6 text-purple-600" />
                        </div>
                        <h5 className="font-medium text-gray-900 mb-1">Family Members</h5>
                        <p className="text-sm text-gray-600">Include spouse and unmarried children under 21</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Fees Section */}
            <section id="fees">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <DollarSign className="h-8 w-8 mr-3 text-green-600" />
                  Fees & Costs
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Process</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Government Fee</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Attorney Fee</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Total Range</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feeBreakdown.map((fee, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium text-gray-900">{fee.process}</td>
                          <td className="py-3 px-4 text-green-600 font-semibold">{fee.government_fee}</td>
                          <td className="py-3 px-4 text-blue-600 font-semibold">{fee.attorney_fee}</td>
                          <td className="py-3 px-4 font-bold text-gray-900">{fee.total}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{fee.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Employment-Based Total Cost</h4>
                    <p className="text-green-800">
                      <strong>EB-1 (no PERM):</strong> $5,000 - $12,000<br/>
                      <strong>EB-2/EB-3 (with PERM):</strong> $10,000 - $25,000<br/>
                      <strong>Including family:</strong> Add $3,000 - $6,000 per person
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Family-Based Total Cost</h4>
                    <p className="text-blue-800">
                      <strong>Immediate Relatives:</strong> $2,000 - $5,000<br/>
                      <strong>Preference Categories:</strong> $2,500 - $6,000<br/>
                      <strong>Self-filing (no attorney):</strong> $800 - $1,500
                    </p>
                  </div>
                </div>
              </Card>
            </section>

            {/* Timeline Section */}
            <section id="timeline">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Clock className="h-8 w-8 mr-3 text-orange-600" />
                  Processing Timeline
                </h2>
                <div className="space-y-8">
                  <p className="text-lg text-gray-700">
                    Green card timelines vary dramatically based on category, country of birth, and current processing backlogs. 
                    Here are typical ranges for each major pathway.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Employment-Based Timelines</h4>
                      
                      <div className="space-y-3">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-blue-900">EB-1 (All Countries)</h5>
                            <Badge variant="secondary">Current</Badge>
                          </div>
                          <p className="text-blue-800 text-sm">
                            <strong>Total Time:</strong> 8-18 months<br/>
                            <strong>I-140:</strong> 4-8 months<br/>
                            <strong>I-485:</strong> 6-15 months
                          </p>
                        </div>
                        
                        <div className="p-4 bg-yellow-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-yellow-900">EB-2 (ROW)</h5>
                            <Badge variant="outline">Current</Badge>
                          </div>
                          <p className="text-yellow-800 text-sm">
                            <strong>Total Time:</strong> 1.5-3 years<br/>
                            <strong>PERM:</strong> 6-18 months<br/>
                            <strong>I-140:</strong> 4-8 months<br/>
                            <strong>I-485:</strong> 8-15 months
                          </p>
                        </div>
                        
                        <div className="p-4 bg-red-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-red-900">EB-2 (India)</h5>
                            <Badge variant="destructive">Long Wait</Badge>
                          </div>
                          <p className="text-red-800 text-sm">
                            <strong>Total Time:</strong> 8-15 years<br/>
                            <strong>PERM + I-140:</strong> 1-2 years<br/>
                            <strong>Priority Date Wait:</strong> 6-12 years<br/>
                            <strong>I-485:</strong> 1-2 years
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Family-Based Timelines</h4>
                      
                      <div className="space-y-3">
                        <div className="p-4 bg-green-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-green-900">Immediate Relatives</h5>
                            <Badge variant="secondary">No Cap</Badge>
                          </div>
                          <p className="text-green-800 text-sm">
                            <strong>Total Time:</strong> 8-24 months<br/>
                            <strong>I-130:</strong> 6-18 months<br/>
                            <strong>I-485:</strong> 8-15 months
                          </p>
                        </div>
                        
                        <div className="p-4 bg-orange-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-orange-900">F2A (LPR Spouse)</h5>
                            <Badge variant="outline">2-3 years</Badge>
                          </div>
                          <p className="text-orange-800 text-sm">
                            <strong>Total Time:</strong> 2-4 years<br/>
                            <strong>Wait for Priority Date:</strong> 2-3 years<br/>
                            <strong>Processing:</strong> 8-15 months
                          </p>
                        </div>
                        
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-purple-900">F4 (Siblings)</h5>
                            <Badge variant="outline">10-24 years</Badge>
                          </div>
                          <p className="text-purple-800 text-sm">
                            <strong>Total Time:</strong> 12-25 years<br/>
                            <strong>Wait for Priority Date:</strong> 10-22 years<br/>
                            <strong>Processing:</strong> 1-3 years
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-3">Factors Affecting Timeline</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-yellow-800 text-sm">
                      <ul className="space-y-1">
                        <li>• Country of birth (per-country limits)</li>
                        <li>• Category and preference level</li>
                        <li>• USCIS processing times and backlogs</li>
                        <li>• Completeness of application</li>
                      </ul>
                      <ul className="space-y-1">
                        <li>• Requests for Evidence (RFEs)</li>
                        <li>• Premium processing availability</li>
                        <li>• Consular processing vs adjustment</li>
                        <li>• Policy changes and government shutdowns</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Resources Section */}
            <section id="resources">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <ExternalLink className="h-8 w-8 mr-3 text-gray-600" />
                  Resources & Links
                </h2>
                <div className="space-y-8">
                  {externalResources.map((category, index) => (
                    <div key={index}>
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">{category.category}</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {category.links.map((link, linkIndex) => (
                          <a
                            key={linkIndex}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50 transition-all group"
                          >
                            <div>
                              <div className="font-medium text-gray-900 group-hover:text-emerald-600">
                                {link.title}
                              </div>
                              <div className="text-sm text-gray-600">{link.description}</div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-emerald-600" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* CTA Section */}
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Track Your Green Card Journey?</h3>
              <p className="text-gray-600 mb-6">
                Monitor your green card application status and get insights into processing times and priority date movements.
              </p>
              <div className="space-x-4">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                    Start Tracking
                  </Button>
                </Link>
                <Link href="/guides">
                  <Button size="lg" variant="outline">
                    More Guides
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}