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
  Globe,
  Calendar,
  Users,
  TrendingUp,
  BookOpen,
  Building2,
  UserCheck,
  Award,
  Briefcase
} from 'lucide-react'

const tableOfContents = [
  { id: 'overview', title: 'L1 Overview', icon: BookOpen },
  { id: 'types', title: 'L1A vs L1B Categories', icon: Users },
  { id: 'eligibility', title: 'Eligibility Requirements', icon: CheckCircle },
  { id: 'process', title: 'Application Process', icon: FileText },
  { id: 'blanket', title: 'Blanket L1 Program', icon: Building2 },
  { id: 'fees', title: 'Fees & Costs', icon: DollarSign },
  { id: 'timeline', title: 'Processing Timeline', icon: Clock },
  { id: 'documents', title: 'Required Documents', icon: FileText },
  { id: 'greencard', title: 'Path to Green Card', icon: Award },
  { id: 'resources', title: 'Resources & Links', icon: ExternalLink }
]

const keyStats = [
  { label: 'Annual Cap', value: 'No Cap', description: 'No numerical limitations' },
  { label: 'Initial Validity', value: '1-3 years', description: 'L1A: 3 years, L1B: 1 year' },
  { label: 'Maximum Stay', value: 'L1A: 7 years', description: 'L1B: 5 years total' },
  { label: 'Processing Time', value: '2-4 months', description: '15 days with premium' }
]

const l1Categories = [
  {
    type: 'L1A',
    title: 'Managers & Executives',
    description: 'For individuals in managerial or executive positions',
    maxStay: '7 years total',
    initialPeriod: 'Up to 3 years',
    greenCardPath: 'EB-1C (fastest pathway)',
    requirements: [
      'Manage people, budgets, or essential business functions',
      'Have discretionary decision-making authority',
      'Receive only general supervision from higher-level executives',
      'Have worked abroad for parent/subsidiary for 1+ year in past 3 years'
    ],
    benefits: [
      'Longer initial validity period (3 years)',
      'Direct path to EB-1C green card',
      'No labor certification required for green card',
      'Family members eligible for work authorization'
    ]
  },
  {
    type: 'L1B',
    title: 'Specialized Knowledge',
    description: 'For employees with specialized knowledge of company products, services, or processes',
    maxStay: '5 years total',
    initialPeriod: 'Up to 1 year',
    greenCardPath: 'EB-2 (requires PERM)',
    requirements: [
      'Possess specialized knowledge of company products/processes',
      'Knowledge must be advanced beyond ordinary',
      'Have worked abroad for parent/subsidiary for 1+ year in past 3 years',
      'Position in US requires specialized knowledge'
    ],
    benefits: [
      'No annual numerical cap',
      'Can lead to permanent residency',
      'Spouse eligible for work authorization (L2 EAD)',
      'Faster processing than H1B'
    ]
  }
]

const eligibilityRequirements = {
  individual: [
    'Must have worked for qualifying foreign entity for at least 1 year in the past 3 years',
    'Must be employed in managerial, executive, or specialized knowledge capacity',
    'Must be coming to US to work for parent, branch, subsidiary, or affiliate',
    'Cannot be majority owner of the company (unless multinational executive)'
  ],
  employer: [
    'Must have qualifying relationship with foreign entity',
    'Both entities must be doing business (not just agents or offices)',
    'US entity must have been doing business for at least 1 year (for new office L1)',
    'Must demonstrate ability to support executive/managerial position'
  ],
  relationship: [
    'Parent/Subsidiary (>50% ownership)',
    'Branch office (same legal entity)',
    'Affiliate (both controlled by same parent)',
    'Joint venture (under specific circumstances)'
  ]
}

const applicationSteps = [
  {
    step: 1,
    title: 'Determine L1 Category & Eligibility',
    description: 'Assess whether position qualifies for L1A or L1B classification',
    timeline: '1-2 weeks',
    details: [
      'Review job duties and organizational structure',
      'Confirm qualifying relationship between entities',
      'Verify foreign employment history',
      'Determine if blanket petition is available'
    ],
    cost: 'Internal assessment'
  },
  {
    step: 2,
    title: 'Prepare Supporting Documentation',
    description: 'Gather comprehensive evidence package',
    timeline: '2-4 weeks',
    details: [
      'Corporate documents proving relationship',
      'Organizational charts and job descriptions',
      'Evidence of qualifying foreign employment',
      'Financial statements and business plans'
    ],
    cost: '$500 - $2,000 (document preparation)'
  },
  {
    step: 3,
    title: 'File Form I-129 Petition',
    description: 'Submit L1 petition to USCIS with supporting evidence',
    timeline: '1 week',
    details: [
      'Complete Form I-129 and L supplement',
      'Include all supporting documents',
      'Pay required fees',
      'Submit to appropriate USCIS service center'
    ],
    cost: '$460 base fee + additional fees'
  },
  {
    step: 4,
    title: 'USCIS Processing & Response',
    description: 'USCIS reviews petition and issues decision',
    timeline: '2-4 months (regular) / 15 days (premium)',
    details: [
      'Initial review of petition',
      'Request for Evidence (RFE) if needed',
      'Site visits may be conducted',
      'Final approval or denial decision'
    ],
    cost: '$2,500 (premium processing, optional)'
  },
  {
    step: 5,
    title: 'Consular Processing (if abroad)',
    description: 'Apply for L1 visa at US consulate',
    timeline: '2-4 weeks',
    details: [
      'Complete Form DS-160',
      'Schedule visa interview',
      'Attend interview with approved petition',
      'Visa issuance if approved'
    ],
    cost: '$190 (visa application fee)'
  }
]

const blanketBenefits = [
  {
    benefit: 'Faster Processing',
    description: 'Individual applications processed directly at consulate',
    icon: Clock
  },
  {
    benefit: 'Lower Burden',
    description: 'Reduced documentation requirements for individual cases',
    icon: FileText
  },
  {
    benefit: 'Flexibility',
    description: 'Easier to transfer employees between qualifying entities',
    icon: Users
  },
  {
    benefit: 'Cost Effective',
    description: 'Lower per-employee costs for large organizations',
    icon: DollarSign
  }
]

const blanketRequirements = [
  'US entity and related entities have obtained 10+ L1 approvals in previous 12 months, OR',
  'Combined annual sales of $25+ million, OR',
  'US workforce of 1,000+ employees',
  'Three or more domestic and foreign branches, subsidiaries, or affiliates'
]

const feeBreakdown = [
  { fee: 'Base Filing Fee', amount: '$460', required: 'Always', description: 'USCIS Form I-129 processing fee' },
  { fee: 'Fraud Prevention Fee', amount: '$500', required: 'Always', description: 'Anti-fraud and detection fee' },
  { fee: 'Premium Processing', amount: '$2,500', required: 'Optional', description: '15-day processing guarantee' },
  { fee: 'Public Law 114-113 Fee', amount: '$4,500', required: 'Some employers', description: 'Employers with 50+ employees where >50% are H1B/L1' },
  { fee: 'Blanket Petition Fee', amount: '$4,460', required: 'Blanket only', description: 'One-time fee for 3-year blanket approval' },
  { fee: 'Visa Application Fee', amount: '$190', required: 'If abroad', description: 'Consular processing fee' }
]

const documentCategories = [
  {
    category: 'Corporate Relationship Documents',
    documents: [
      'Articles of incorporation for both entities',
      'Stock certificates and ownership records',
      'Consolidated financial statements',
      'Joint venture agreements (if applicable)',
      'Merger or acquisition documents',
      'Corporate organizational charts'
    ]
  },
  {
    category: 'Business Operations Evidence',
    documents: [
      'Business licenses and registrations',
      'Tax returns for both entities',
      'Audited financial statements',
      'Business plans and projections',
      'Marketing materials and websites',
      'Lease agreements for office space'
    ]
  },
  {
    category: 'Individual Qualification Documents',
    documents: [
      'Detailed resume and work history',
      'Foreign employment contracts and payroll records',
      'Job descriptions for foreign and US positions',
      'Organizational charts showing reporting structure',
      'Performance evaluations and recommendations',
      'Educational credentials and certificates'
    ]
  }
]

const greenCardPaths = [
  {
    category: 'EB-1C (L1A Holders)',
    description: 'Multinational manager/executive category',
    advantages: [
      'No labor certification required',
      'Current priority dates (no wait)',
      'Can self-petition in some cases',
      'Fastest path to green card'
    ],
    timeline: '8-15 months',
    requirements: [
      'Must be employed by same employer or affiliate',
      'Must work in managerial/executive capacity',
      'US entity must have been in business for 1+ years'
    ]
  },
  {
    category: 'EB-2 (L1B Holders)',
    description: 'Advanced degree professional category',
    advantages: [
      'Well-established category',
      'Can lead to National Interest Waiver',
      'Spouse can work with EAD'
    ],
    timeline: '2-4 years (depends on country)',
    requirements: [
      'Labor certification (PERM) required',
      'Advanced degree or exceptional ability',
      'Job offer from US employer'
    ]
  }
]

const externalResources = [
  {
    category: 'Official USCIS Resources',
    links: [
      { title: 'L1 Intracompany Transfers', url: 'https://www.uscis.gov/working-in-the-united-states/temporary-nonimmigrant-workers/l-1-intracompany-transferee', description: 'Official USCIS L1 page' },
      { title: 'Form I-129 Instructions', url: 'https://www.uscis.gov/sites/default/files/document/forms/i-129instr.pdf', description: 'Complete filing instructions' },
      { title: 'L1 Blanket Petition', url: 'https://www.uscis.gov/working-in-the-united-states/temporary-nonimmigrant-workers/l-1-intracompany-transferee/l-1-blanket-petition-process', description: 'Blanket petition information' },
      { title: 'Premium Processing', url: 'https://www.uscis.gov/forms/how-do-i-use-premium-processing-service', description: 'Premium processing service' }
    ]
  },
  {
    category: 'Legal & Professional Resources',
    links: [
      { title: 'AILA L1 Practice Advisory', url: 'https://www.aila.org/', description: 'Immigration lawyers association' },
      { title: 'State Department Visa Info', url: 'https://travel.state.gov/content/travel/en/us-visas/employment/intracompany-transferees-l1.html', description: 'Consular processing information' },
      { title: 'IRS Tax Information', url: 'https://www.irs.gov/individuals/international-taxpayers', description: 'Tax obligations for L1 holders' }
    ]
  },
  {
    category: 'Business Resources',
    links: [
      { title: 'SBA International Trade', url: 'https://www.sba.gov/business-guide/grow-your-business/international-trade', description: 'Support for international businesses' },
      { title: 'SCORE Business Mentoring', url: 'https://www.score.org/', description: 'Free business mentoring' },
      { title: 'USPTO Trademark Search', url: 'https://www.uspto.gov/trademarks/search', description: 'Trademark and patent searches' }
    ]
  }
]

export default function L1VisaGuide() {
  const [activeSection, setActiveSection] = useState('overview')

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/guides" className="flex items-center space-x-2 text-green-600 hover:text-green-700">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Guides</span>
            </Link>
            <div className="text-sm text-gray-500">
              <Clock className="h-4 w-4 inline mr-1" />
              12 min read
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
                            ? 'bg-green-50 text-green-700 border-green-200' 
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
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Complete L1 Visa Guide
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Navigate the L1 intracompany transfer visa for managers, executives, and specialized knowledge employees. 
                No annual cap, faster processing, and direct path to green card.
              </p>
              
              {/* Key Stats */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {keyStats.map((stat, index) => (
                  <Card key={index} className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600 mb-1">{stat.value}</div>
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
                  <BookOpen className="h-8 w-8 mr-3 text-green-600" />
                  L1 Overview
                </h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-700 mb-6">
                    The L1 visa allows multinational companies to transfer employees from foreign offices to US operations. 
                    It's designed for managers, executives, and employees with specialized knowledge of company operations.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Advantages</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>No annual numerical cap or lottery</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Dual intent (can apply for green card)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>L2 dependent visas with work authorization</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Direct path to EB-1C green card (L1A)</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Business Requirements</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Qualifying relationship between entities</li>
                        <li>• Both entities actively doing business</li>
                        <li>• Legitimate business need for transfer</li>
                        <li>• Ability to support managerial position</li>
                        <li>• Compliance with business operations</li>
                        <li>• Financial capacity to pay wages</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-green-600 mt-1 mr-3" />
                      <div>
                        <h4 className="font-semibold text-green-900 mb-2">Key Difference from H1B</h4>
                        <p className="text-green-800">
                          Unlike H1B, L1 visas have no annual cap and don't require a degree for specialized knowledge positions. 
                          However, they require a qualifying relationship between foreign and US entities and prior employment abroad.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Types Section */}
            <section id="types">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Users className="h-8 w-8 mr-3 text-blue-600" />
                  L1A vs L1B Categories
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {l1Categories.map((category, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                          category.type === 'L1A' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {category.type}
                        </div>
                        <Badge variant="outline">{category.maxStay}</Badge>
                      </div>
                      
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h4>
                      <p className="text-gray-700 mb-4">{category.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <div className="font-medium text-gray-900">Initial Period</div>
                          <div className="text-gray-600">{category.initialPeriod}</div>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Green Card</div>
                          <div className="text-gray-600">{category.greenCardPath}</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <h5 className="font-medium text-gray-900 mb-2">Requirements</h5>
                        <ul className="space-y-1 text-sm text-gray-700">
                          {category.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Key Benefits</h5>
                        <ul className="space-y-1 text-sm">
                          {category.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span className="text-gray-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* Eligibility Section */}
            <section id="eligibility">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <CheckCircle className="h-8 w-8 mr-3 text-green-600" />
                  Eligibility Requirements
                </h2>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Individual Requirements</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {eligibilityRequirements.individual.map((req, index) => (
                        <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Employer Requirements</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {eligibilityRequirements.employer.map((req, index) => (
                        <div key={index} className="flex items-start p-4 bg-blue-50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Qualifying Corporate Relationships</h4>
                    <div className="bg-purple-50 p-6 rounded-lg">
                      <ul className="space-y-3">
                        {eligibilityRequirements.relationship.map((rel, index) => (
                          <li key={index} className="flex items-start">
                            <Building2 className="h-5 w-5 text-purple-600 mt-0.5 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{rel}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Process Section */}
            <section id="process">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="h-8 w-8 mr-3 text-purple-600" />
                  Application Process
                </h2>
                <div className="space-y-6">
                  {applicationSteps.map((step, index) => (
                    <div key={index} className="relative">
                      {index < applicationSteps.length - 1 && (
                        <div className="absolute left-6 top-16 w-px h-24 bg-gray-200"></div>
                      )}
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 font-bold">{step.step}</span>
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
                                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                <span className="text-gray-700">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* Blanket Section */}
            <section id="blanket">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Building2 className="h-8 w-8 mr-3 text-indigo-600" />
                  Blanket L1 Program
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    The Blanket L1 petition allows qualifying multinational companies to obtain a single approval 
                    that covers multiple future L1 transfers, streamlining the process for large organizations.
                  </p>
                  
                  <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
                    <h4 className="font-semibold text-indigo-900 mb-3">Blanket L1 Qualification Criteria (any one of):</h4>
                    <ul className="space-y-2 text-indigo-800">
                      {blanketRequirements.map((req, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-indigo-600 mt-0.5 mr-3 flex-shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {blanketBenefits.map((benefit, index) => {
                      const IconComponent = benefit.icon
                      return (
                        <div key={index} className="flex items-start p-4 bg-white border border-gray-200 rounded-lg">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                            <IconComponent className="h-5 w-5 text-indigo-600" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-900 mb-1">{benefit.benefit}</h5>
                            <p className="text-gray-700 text-sm">{benefit.description}</p>
                          </div>
                        </div>
                      )
                    })}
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
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Fee Type</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Amount</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Required</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feeBreakdown.map((fee, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium text-gray-900">{fee.fee}</td>
                          <td className="py-3 px-4 text-green-600 font-semibold">{fee.amount}</td>
                          <td className="py-3 px-4">
                            <Badge variant={fee.required === 'Always' ? 'default' : fee.required === 'Optional' ? 'secondary' : 'outline'}>
                              {fee.required}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{fee.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Individual Petition Cost</h4>
                    <p className="text-green-800">
                      <strong>Minimum:</strong> $960 (Base + Fraud fees)<br/>
                      <strong>Typical:</strong> $3,000 - $5,000 (including legal fees)<br/>
                      <strong>With Premium:</strong> $3,460 - $8,000
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Blanket Petition Cost</h4>
                    <p className="text-blue-800">
                      <strong>Initial Blanket:</strong> $4,460 (3-year approval)<br/>
                      <strong>Per Employee:</strong> $190 (visa fee only)<br/>
                      <strong>Break-even:</strong> ~5-10 employees over 3 years
                    </p>
                  </div>
                </div>
              </Card>
            </section>

            {/* Timeline Section */}
            <section id="timeline">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Clock className="h-8 w-8 mr-3 text-blue-600" />
                  Processing Timeline
                </h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">Regular Processing</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-700">Individual L1 Petition</span>
                          <span className="font-medium">2-4 months</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Blanket L1 Petition</span>
                          <span className="font-medium">3-6 months</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">Consular Processing</span>
                          <span className="font-medium">2-4 weeks</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-3">Premium Processing</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-blue-800">Individual L1 Petition</span>
                          <span className="font-medium text-blue-900">15 days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-800">Blanket L1 Petition</span>
                          <span className="font-medium text-blue-900">15 days</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-800">Additional Fee</span>
                          <span className="font-medium text-blue-900">$2,500</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-3">Planning Timeline</h4>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-yellow-900">6 months before</div>
                        <div className="text-yellow-800">Begin planning and documentation</div>
                      </div>
                      <div>
                        <div className="font-medium text-yellow-900">3 months before</div>
                        <div className="text-yellow-800">File petition with USCIS</div>
                      </div>
                      <div>
                        <div className="font-medium text-yellow-900">Transfer date</div>
                        <div className="text-yellow-800">Employee begins work in US</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Documents Section */}
            <section id="documents">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="h-8 w-8 mr-3 text-red-600" />
                  Required Documents
                </h2>
                <div className="space-y-8">
                  {documentCategories.map((category, index) => (
                    <div key={index}>
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">{category.category}</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {category.documents.map((doc, docIndex) => (
                          <div key={docIndex} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-orange-600 mt-1 mr-3" />
                      <div>
                        <h4 className="font-semibold text-orange-900 mb-2">Documentation Best Practices</h4>
                        <ul className="text-orange-800 space-y-1">
                          <li>• Provide detailed organizational charts showing reporting relationships</li>
                          <li>• Include financial statements for both entities for past 2-3 years</li>
                          <li>• Document the qualifying relationship with corporate records</li>
                          <li>• Prepare detailed job descriptions for both foreign and US positions</li>
                          <li>• Show evidence of specialized knowledge through training records, certifications</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Green Card Section */}
            <section id="greencard">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Award className="h-8 w-8 mr-3 text-yellow-600" />
                  Path to Green Card
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    L1 visa holders have excellent pathways to permanent residency, especially L1A managers and executives 
                    who qualify for the EB-1C category without labor certification.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {greenCardPaths.map((path, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xl font-semibold text-gray-900">{path.category}</h4>
                          <Badge variant="outline">{path.timeline}</Badge>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{path.description}</p>
                        
                        <div className="mb-4">
                          <h5 className="font-medium text-gray-900 mb-2">Key Advantages</h5>
                          <ul className="space-y-1">
                            {path.advantages.map((advantage, advIndex) => (
                              <li key={advIndex} className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                                <span className="text-gray-700 text-sm">{advantage}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Requirements</h5>
                          <ul className="space-y-1">
                            {path.requirements.map((req, reqIndex) => (
                              <li key={reqIndex} className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                <span className="text-gray-700 text-sm">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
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
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all group"
                          >
                            <div>
                              <div className="font-medium text-gray-900 group-hover:text-green-600">
                                {link.title}
                              </div>
                              <div className="text-sm text-gray-600">{link.description}</div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Track Your L1 Case?</h3>
              <p className="text-gray-600 mb-6">
                Monitor your L1 petition status and get insights into processing times and approval trends.
              </p>
              <div className="space-x-4">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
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