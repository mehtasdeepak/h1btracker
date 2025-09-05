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
  Building2,
  Calendar,
  Users,
  TrendingUp,
  BookOpen,
  Calculator,
  Globe
} from 'lucide-react'

const tableOfContents = [
  { id: 'overview', title: 'H1B Overview', icon: BookOpen },
  { id: 'eligibility', title: 'Eligibility Requirements', icon: CheckCircle },
  { id: 'process', title: 'Application Process', icon: FileText },
  { id: 'lottery', title: 'H1B Lottery System', icon: TrendingUp },
  { id: 'fees', title: 'Fees & Costs', icon: DollarSign },
  { id: 'timeline', title: 'Processing Timeline', icon: Clock },
  { id: 'documents', title: 'Required Documents', icon: FileText },
  { id: 'transfer', title: 'H1B Transfer', icon: Globe },
  { id: 'extension', title: 'Extensions & Renewals', icon: Calendar },
  { id: 'resources', title: 'Resources & Links', icon: ExternalLink }
]

const keyStats = [
  { label: 'Annual Cap', value: '85,000', description: '65K regular + 20K masters' },
  { label: 'Selection Rate', value: '~26%', description: 'Based on 2024 lottery' },
  { label: 'Processing Time', value: '1-6 months', description: 'Regular processing' },
  { label: 'Premium Processing', value: '15 days', description: 'Additional $2,500 fee' }
]

const eligibilityRequirements = [
  {
    category: 'Education',
    requirements: [
      'Bachelor\'s degree or higher (US equivalent)',
      'Degree must be related to the specialty occupation',
      'Foreign degrees require credential evaluation',
      'Master\'s degree qualifies for additional 20K cap'
    ]
  },
  {
    category: 'Job Requirements',
    requirements: [
      'Position must qualify as "specialty occupation"',
      'Job requires theoretical and practical application of specialized knowledge',
      'Employer must demonstrate need for degree-level position',
      'Salary must meet prevailing wage requirements'
    ]
  },
  {
    category: 'Employer Requirements',
    requirements: [
      'Valid business entity in the US',
      'Ability to pay the offered wage',
      'No adverse immigration history',
      'Compliance with labor condition requirements'
    ]
  }
]

const applicationSteps = [
  {
    step: 1,
    title: 'Labor Condition Application (LCA)',
    description: 'Employer files Form ETA-9035 with Department of Labor',
    timeline: '1-7 days',
    details: [
      'Determine prevailing wage for the position',
      'Post notice at worksite for 10 business days',
      'File LCA electronically with DOL',
      'LCA valid for 3 years from certification date'
    ],
    cost: 'Free'
  },
  {
    step: 2,
    title: 'H1B Registration (if required)',
    description: 'Electronic registration during filing period (March)',
    timeline: 'March 1-31 (typically)',
    details: [
      'Employer registers each beneficiary',
      'Basic information required (no documents)',
      'Registration fee per beneficiary',
      'Selection notices sent if chosen in lottery'
    ],
    cost: '$10 per beneficiary'
  },
  {
    step: 3,
    title: 'H1B Petition Filing',
    description: 'File Form I-129 with USCIS if selected',
    timeline: '90 days from selection notice',
    details: [
      'Prepare comprehensive petition package',
      'Include all supporting documents',
      'Pay required fees',
      'Submit to appropriate USCIS service center'
    ],
    cost: '$460 - $2,000+ (varies by fees)'
  },
  {
    step: 4,
    title: 'USCIS Processing',
    description: 'USCIS reviews and adjudicates petition',
    timeline: '1-6 months (regular) / 15 days (premium)',
    details: [
      'Initial review of petition',
      'Request for Evidence (RFE) if needed',
      'Final decision: Approval or Denial',
      'I-797 Notice of Action if approved'
    ],
    cost: '$2,500 (premium processing, optional)'
  },
  {
    step: 5,
    title: 'Visa Application (if abroad)',
    description: 'Apply for H1B visa at US consulate',
    timeline: '2-4 weeks',
    details: [
      'Complete Form DS-160',
      'Schedule visa interview',
      'Attend interview with documents',
      'Visa issuance if approved'
    ],
    cost: '$190 (visa application fee)'
  }
]

const feeBreakdown = [
  { fee: 'Base Filing Fee', amount: '$460', required: 'Always', description: 'USCIS Form I-129 processing fee' },
  { fee: 'ACWIA Training Fee', amount: '$750/$1,500', required: 'Most cases', description: '$1,500 for 25+ employees, $750 for <25 employees' },
  { fee: 'Fraud Prevention Fee', amount: '$500', required: 'Always', description: 'Anti-fraud and detection fee' },
  { fee: 'Premium Processing', amount: '$2,500', required: 'Optional', description: '15-day processing guarantee' },
  { fee: 'Public Law 114-113 Fee', amount: '$4,000', required: 'Some employers', description: 'Employers with 50+ employees where >50% are H1B/L1' },
  { fee: 'Visa Application Fee', amount: '$190', required: 'If abroad', description: 'Consular processing fee' }
]

const commonDocuments = [
  {
    category: 'Employer Documents',
    documents: [
      'Certified LCA from Department of Labor',
      'Support letter explaining the position',
      'Company organizational chart',
      'Evidence of ability to pay wage',
      'Business license and tax documents',
      'Contracts or statements of work (if applicable)'
    ]
  },
  {
    category: 'Beneficiary Documents',
    documents: [
      'Resume and curriculum vitae',
      'Educational credentials and transcripts',
      'Foreign credential evaluation (if applicable)',
      'Previous employment authorization documents',
      'Passport biographical page',
      'Previous H1B approvals (if applicable)'
    ]
  },
  {
    category: 'Position Documents',
    documents: [
      'Detailed job description',
      'Organizational chart showing position',
      'Evidence position requires degree',
      'Prevailing wage determination',
      'Industry standards documentation',
      'Similar job postings from competitors'
    ]
  }
]

const externalResources = [
  {
    category: 'Official USCIS Resources',
    links: [
      { title: 'H1B Specialty Occupations', url: 'https://www.uscis.gov/working-in-the-united-states/temporary-nonimmigrant-workers/h-1b-specialty-occupations', description: 'Official USCIS H1B page' },
      { title: 'Form I-129 Instructions', url: 'https://www.uscis.gov/sites/default/files/document/forms/i-129instr.pdf', description: 'Complete filing instructions' },
      { title: 'Premium Processing', url: 'https://www.uscis.gov/forms/how-do-i-use-premium-processing-service', description: 'Premium processing information' },
      { title: 'H1B Cap Count', url: 'https://www.uscis.gov/working-in-the-united-states/temporary-nonimmigrant-workers/h-1b-specialty-occupations/h-1b-fiscal-year-fy-2024-cap-season', description: 'Annual cap updates' }
    ]
  },
  {
    category: 'Department of Labor',
    links: [
      { title: 'LCA Filing System', url: 'https://flag.dol.gov/', description: 'File Labor Condition Applications' },
      { title: 'Prevailing Wage Database', url: 'https://www.foreignlaborcert.doleta.gov/pwd.cfm', description: 'Determine prevailing wages' },
      { title: 'LCA Disclosure Data', url: 'https://www.dol.gov/agencies/eta/foreign-labor/performance', description: 'Public LCA data' }
    ]
  },
  {
    category: 'Legal & Professional Resources',
    links: [
      { title: 'AILA (Immigration Lawyers)', url: 'https://www.aila.org/', description: 'Find immigration attorneys' },
      { title: 'Nolo Immigration Guide', url: 'https://www.nolo.com/legal-encyclopedia/visa-immigration', description: 'Legal guidance for immigrants' },
      { title: 'SHRM H1B Resources', url: 'https://www.shrm.org/', description: 'HR professional resources' }
    ]
  }
]

export default function H1BVisaGuide() {
  const [activeSection, setActiveSection] = useState('overview')

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/guides" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Guides</span>
            </Link>
            <div className="text-sm text-gray-500">
              <Clock className="h-4 w-4 inline mr-1" />
              15 min read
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
                            ? 'bg-blue-50 text-blue-700 border-blue-200' 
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
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Complete H1B Visa Guide
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Master the H1B specialty occupation visa process from application to approval. 
                Learn about requirements, lottery system, fees, and timelines.
              </p>
              
              {/* Key Stats */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                {keyStats.map((stat, index) => (
                  <Card key={index} className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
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
                  <BookOpen className="h-8 w-8 mr-3 text-blue-600" />
                  H1B Overview
                </h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-700 mb-6">
                    The H1B visa is a temporary nonimmigrant visa that allows US companies to employ foreign workers 
                    in specialty occupations that require theoretical or technical expertise in specialized fields.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>3-year initial validity (extendable to 6 years)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Dual intent visa (can apply for green card)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>H4 dependent visas for spouse and children</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Portable between employers (with new petition)</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Common Occupations</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Software Engineers & Developers</li>
                        <li>• Data Scientists & Analysts</li>
                        <li>• Financial Analysts</li>
                        <li>• Engineers (Civil, Mechanical, Electrical)</li>
                        <li>• Healthcare Professionals</li>
                        <li>• Management Consultants</li>
                        <li>• Research Scientists</li>
                        <li>• Architects & Designers</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Important Note</h4>
                        <p className="text-blue-800">
                          H1B visas are subject to an annual numerical cap (85,000 total). Due to high demand, 
                          USCIS conducts a lottery system to select petitions for processing.
                        </p>
                      </div>
                    </div>
                  </div>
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
                <div className="space-y-6">
                  {eligibilityRequirements.map((category, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">{category.category}</h4>
                      <ul className="space-y-3">
                        {category.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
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
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-bold">{step.step}</span>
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
              </Card>
            </section>

            {/* Lottery Section */}
            <section id="lottery">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="h-8 w-8 mr-3 text-orange-600" />
                  H1B Lottery System
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Due to high demand exceeding the annual cap, USCIS uses a lottery system to randomly select 
                    H1B petitions for processing.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-blue-900 mb-4">Regular Cap</h4>
                      <div className="text-3xl font-bold text-blue-600 mb-2">65,000</div>
                      <p className="text-blue-800">Bachelor's degree or equivalent</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-green-900 mb-4">Master's Cap</h4>
                      <div className="text-3xl font-bold text-green-600 mb-2">20,000</div>
                      <p className="text-green-800">Master's degree or higher from US institution</p>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-3">Lottery Process Timeline</h4>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-yellow-900">March 1-31</div>
                        <div className="text-yellow-800">Registration Period</div>
                      </div>
                      <div>
                        <div className="font-medium text-yellow-900">Late March</div>
                        <div className="text-yellow-800">Lottery Conducted</div>
                      </div>
                      <div>
                        <div className="font-medium text-yellow-900">April 1 - June 30</div>
                        <div className="text-yellow-800">Petition Filing Window</div>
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
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Total Cost Estimate</h4>
                  <p className="text-green-800">
                    <strong>Minimum:</strong> $1,710 (Base + ACWIA + Fraud fees)<br/>
                    <strong>Typical:</strong> $3,000 - $5,000 (including legal fees and premium processing)<br/>
                    <strong>Maximum:</strong> $8,000+ (for large employers with all fees)
                  </p>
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
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">Annual H1B Timeline</h4>
                      <Badge variant="secondary">FY 2024 Schedule</Badge>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-24 text-sm font-medium text-gray-900">Jan - Feb</div>
                        <div className="flex-1 bg-blue-100 h-8 rounded flex items-center px-3">
                          <span className="text-blue-900 font-medium">Preparation & LCA Filing</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-24 text-sm font-medium text-gray-900">March</div>
                        <div className="flex-1 bg-orange-100 h-8 rounded flex items-center px-3">
                          <span className="text-orange-900 font-medium">Registration Period</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-24 text-sm font-medium text-gray-900">April - June</div>
                        <div className="flex-1 bg-green-100 h-8 rounded flex items-center px-3">
                          <span className="text-green-900 font-medium">Petition Filing (if selected)</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-24 text-sm font-medium text-gray-900">Apr - Sep</div>
                        <div className="flex-1 bg-purple-100 h-8 rounded flex items-center px-3">
                          <span className="text-purple-900 font-medium">USCIS Processing</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-24 text-sm font-medium text-gray-900">October 1</div>
                        <div className="flex-1 bg-yellow-100 h-8 rounded flex items-center px-3">
                          <span className="text-yellow-900 font-medium">H1B Start Date</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-3">Regular Processing</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• 2-6 months typical processing time</li>
                        <li>• May receive Request for Evidence (RFE)</li>
                        <li>• Free processing option</li>
                        <li>• No processing time guarantee</li>
                      </ul>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-3">Premium Processing</h4>
                      <ul className="space-y-2 text-blue-800">
                        <li>• 15 calendar days processing</li>
                        <li>• $2,500 additional fee</li>
                        <li>• Decision or RFE within 15 days</li>
                        <li>• Can be requested anytime during process</li>
                      </ul>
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
                <div className="space-y-6">
                  {commonDocuments.map((category, index) => (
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
                        <h4 className="font-semibold text-orange-900 mb-2">Document Tips</h4>
                        <ul className="text-orange-800 space-y-1">
                          <li>• All foreign documents must be translated to English</li>
                          <li>• Provide certified copies of original documents</li>
                          <li>• Educational credentials may need third-party evaluation</li>
                          <li>• Keep copies of everything for your records</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Transfer Section */}
            <section id="transfer">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Globe className="h-8 w-8 mr-3 text-purple-600" />
                  H1B Transfer
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    H1B transfer allows you to change employers while maintaining your H1B status. 
                    The process involves filing a new H1B petition with the new employer.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Transfer Benefits</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>No cap restriction (not subject to lottery)</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Can start work immediately upon filing</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>Keep remaining time on original H1B</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2" />
                          <span>No need to leave the US</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Transfer Requirements</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span>Must be in valid H1B status</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span>New employer must file H1B petition</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span>Job must still qualify as specialty occupation</span>
                        </li>
                        <li className="flex items-start">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span>Meet prevailing wage requirements</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-3">Transfer Timeline</h4>
                    <div className="text-blue-800">
                      <strong>Filing to Start Work:</strong> Immediately (with receipt notice)<br/>
                      <strong>Processing Time:</strong> 2-6 months (regular) or 15 days (premium)<br/>
                      <strong>Total Cost:</strong> Similar to new H1B petition ($3,000-$5,000)
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Extension Section */}
            <section id="extension">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="h-8 w-8 mr-3 text-indigo-600" />
                  Extensions & Renewals
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    H1B visas can be extended in 3-year increments up to a maximum of 6 years, 
                    with exceptions for those with pending green card applications.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-green-900 mb-2">First Extension</h4>
                      <div className="text-2xl font-bold text-green-600 mb-2">Years 4-6</div>
                      <p className="text-green-800 text-sm">
                        Standard 3-year extension available to all H1B holders
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-blue-900 mb-2">AC21 Extension</h4>
                      <div className="text-2xl font-bold text-blue-600 mb-2">Beyond 6 Years</div>
                      <p className="text-blue-800 text-sm">
                        Available with approved I-140 or pending green card application
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-purple-900 mb-2">Recapture Time</h4>
                      <div className="text-2xl font-bold text-purple-600 mb-2">Extra Time</div>
                      <p className="text-purple-800 text-sm">
                        Reclaim time spent outside US during H1B validity
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-3">Extension Filing Timeline</h4>
                    <ul className="text-yellow-800 space-y-2">
                      <li>• File extension 6 months before expiration</li>
                      <li>• Can continue working for 240 days if filed timely</li>
                      <li>• Premium processing recommended for faster decisions</li>
                      <li>• No gap in employment allowed</li>
                    </ul>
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
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                          >
                            <div>
                              <div className="font-medium text-gray-900 group-hover:text-blue-600">
                                {link.title}
                              </div>
                              <div className="text-sm text-gray-600">{link.description}</div>
                            </div>
                            <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Track Your H1B Case?</h3>
              <p className="text-gray-600 mb-6">
                Use our advanced case tracking system to monitor your H1B petition status and get real-time updates.
              </p>
              <div className="space-x-4">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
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