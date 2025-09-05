'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  HelpCircle,
  BarChart3,
  TrendingUp,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Users,
  FileText,
  Target,
  Activity,
  PieChart,
  LineChart,
  Info,
  Lightbulb,
  Settings,
  Bell,
  Search
} from 'lucide-react'

const helpSections = [
  { id: 'dashboard', title: 'Dashboard Overview', icon: BarChart3 },
  { id: 'progress', title: 'Progress Tracking', icon: TrendingUp },
  { id: 'analytics', title: 'Analytics Charts', icon: PieChart },
  { id: 'colors', title: 'Color Meanings', icon: Target },
  { id: 'features', title: 'Key Features', icon: Settings },
  { id: 'notifications', title: 'Notifications', icon: Bell },
  { id: 'tips', title: 'Pro Tips', icon: Lightbulb }
]

const colorMeanings = [
  {
    color: 'bg-blue-500',
    name: 'Blue',
    meaning: 'Primary Actions & Information',
    examples: ['Check Status button', 'Primary navigation', 'Information sections'],
    textColor: 'text-blue-700'
  },
  {
    color: 'bg-green-500',
    name: 'Green',
    meaning: 'Success & Approval',
    examples: ['Case approved status', 'Completed tasks', 'Positive trends'],
    textColor: 'text-green-700'
  },
  {
    color: 'bg-yellow-500',
    name: 'Yellow/Orange',
    meaning: 'Warning & In Progress',
    examples: ['Pending status', 'RFE issued', 'Processing delays'],
    textColor: 'text-yellow-700'
  },
  {
    color: 'bg-red-500',
    name: 'Red',
    meaning: 'Errors & Denials',
    examples: ['Case denied', 'System errors', 'Critical issues'],
    textColor: 'text-red-700'
  },
  {
    color: 'bg-purple-500',
    name: 'Purple',
    meaning: 'Analytics & Insights',
    examples: ['Processing statistics', 'Data insights', 'Analytics sections'],
    textColor: 'text-purple-700'
  },
  {
    color: 'bg-gray-500',
    name: 'Gray',
    meaning: 'Neutral & Secondary',
    examples: ['Background elements', 'Secondary text', 'Inactive states'],
    textColor: 'text-gray-700'
  }
]

const dashboardFeatures = [
  {
    feature: 'Case Overview',
    description: 'Shows your current case status, receipt number, and last update',
    location: 'Top left of dashboard',
    calculation: 'Real-time data from your case records',
    icon: FileText,
    color: 'bg-blue-100 text-blue-700'
  },
  {
    feature: 'Progress Percentage',
    description: 'Visual indicator of your case progress through the immigration process',
    location: 'Center of overview card',
    calculation: 'Based on case status, timeline, and processing stage',
    icon: TrendingUp,
    color: 'bg-green-100 text-green-700'
  },
  {
    feature: 'Days Waiting',
    description: 'Number of days since your case was filed or last updated',
    location: 'Timeline section',
    calculation: 'Current date minus filing date or last status update',
    icon: Calendar,
    color: 'bg-orange-100 text-orange-700'
  },
  {
    feature: 'Your Odds',
    description: 'Statistical analysis of approval likelihood based on historical data',
    location: 'Right panel of dashboard',
    calculation: 'Based on form type, service center, and processing patterns',
    icon: Target,
    color: 'bg-purple-100 text-purple-700'
  },
  {
    feature: 'Processing Statistics',
    description: 'Current USCIS processing data for your form type and service center',
    location: 'Analytics tab',
    calculation: 'Latest USCIS data aggregated by form type and processing center',
    icon: BarChart3,
    color: 'bg-blue-100 text-blue-700'
  },
  {
    feature: 'Timeline Visualization',
    description: 'Interactive timeline showing your case journey and milestones',
    location: 'Overview tab, timeline section',
    calculation: 'Key dates and events in your immigration process',
    icon: Activity,
    color: 'bg-gray-100 text-gray-700'
  }
]

const analyticsCharts = [
  {
    chart: 'Approval Rate Gauge',
    purpose: 'Shows the percentage of cases approved for your form type',
    colors: {
      'Green (80%+)': 'Excellent approval rate',
      'Yellow (60-80%)': 'Good approval rate', 
      'Red (<60%)': 'Lower approval rate'
    },
    dataSource: 'USCIS processing statistics',
    interpretation: 'Higher percentages indicate better approval chances'
  },
  {
    chart: 'Processing Time Chart',
    purpose: 'Displays median processing times and percentiles',
    colors: {
      'Blue bars': 'Different processing time ranges',
      'Green line': '50th percentile (median)',
      'Orange line': '80th percentile',
      'Red line': '93rd percentile'
    },
    dataSource: 'USCIS case processing data',
    interpretation: 'Shows how long similar cases typically take'
  },
  {
    chart: 'Case Volume Breakdown',
    purpose: 'Shows distribution of case types and outcomes',
    colors: {
      'Green': 'Approved cases',
      'Yellow': 'RFE issued',
      'Blue': 'Received/Pending',
      'Red': 'Denied cases'
    },
    dataSource: 'USCIS quarterly reports',
    interpretation: 'Understand the volume and outcomes of similar cases'
  },
  {
    chart: 'Monthly Trends',
    purpose: 'Tracks processing trends over time',
    colors: {
      'Green trend': 'Improving processing',
      'Red trend': 'Declining processing',
      'Blue trend': 'Stable processing'
    },
    dataSource: 'Historical USCIS data',
    interpretation: 'Indicates whether processing is getting faster or slower'
  },
  {
    chart: 'Backlog Analysis',
    purpose: 'Shows pending case volume and trends',
    colors: {
      'Purple': 'Current backlog',
      'Gray': 'Historical average',
      'Trend lines': 'Direction of change'
    },
    dataSource: 'USCIS pending case data',
    interpretation: 'Helps predict future processing delays'
  }
]

const progressCalculation = [
  {
    status: 'Case Received',
    percentage: '15%',
    description: 'Your case has been received and is in the initial review queue'
  },
  {
    status: 'Initial Review',
    percentage: '30%',
    description: 'USCIS has begun reviewing your case and documents'
  },
  {
    status: 'RFE Issued',
    percentage: '45%',
    description: 'Request for Evidence issued - additional documentation required'
  },
  {
    status: 'RFE Response Review',
    percentage: '70%',
    description: 'USCIS is reviewing your response to the RFE'
  },
  {
    status: 'Decision Pending',
    percentage: '85%',
    description: 'Your case is under final review for decision'
  },
  {
    status: 'Case Approved',
    percentage: '100%',
    description: 'Congratulations! Your case has been approved'
  },
  {
    status: 'Case Denied',
    percentage: '100%',
    description: 'Your case was denied - consider consulting an immigration attorney'
  }
]

export default function HelpCenterPage() {
  const [activeSection, setActiveSection] = useState('dashboard')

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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <HelpCircle className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Help Center</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/guides" className="text-blue-600 hover:text-blue-700 font-medium">
                Guides
              </Link>
              <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 font-medium">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Help Topics</h3>
                <nav className="space-y-2">
                  {helpSections.map((section) => {
                    const IconComponent = section.icon
                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                          activeSection === section.id 
                            ? 'bg-blue-50 text-blue-700 border-blue-200' 
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                        <span>{section.title}</span>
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
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Dashboard Help Center
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Learn how to use your H1BTracker dashboard, understand the analytics, 
                and make the most of all features to track your immigration case effectively.
              </p>
            </div>

            {/* Dashboard Overview */}
            <section id="dashboard">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
                  Dashboard Overview
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Your H1BTracker dashboard is designed to give you a comprehensive view of your immigration case 
                    with real-time updates, analytics, and actionable insights.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <h4 className="font-semibold text-blue-900 mb-2">Overview Tab</h4>
                      <p className="text-blue-800 text-sm">Your case summary, progress, timeline, and current status</p>
                    </div>
                    
                    <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                        <BarChart3 className="h-6 w-6 text-purple-600" />
                      </div>
                      <h4 className="font-semibold text-purple-900 mb-2">Analytics Tab</h4>
                      <p className="text-purple-800 text-sm">Processing statistics, trends, and data insights for your case type</p>
                    </div>
                    
                    <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                        <Users className="h-6 w-6 text-green-600" />
                      </div>
                      <h4 className="font-semibold text-green-900 mb-2">Community Tab</h4>
                      <p className="text-green-800 text-sm">Connect with others, share experiences, and get support</p>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Progress Tracking */}
            <section id="progress">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <TrendingUp className="h-8 w-8 mr-3 text-green-600" />
                  Progress Tracking
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Your progress percentage is calculated based on your case status, processing stage, 
                    and typical timeline for your form type. Here's how we calculate it:
                  </p>
                  
                  <div className="space-y-4">
                    {progressCalculation.map((stage, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            stage.percentage === '100%' 
                              ? stage.status.includes('Approved') ? 'bg-green-100' : 'bg-red-100'
                              : 'bg-blue-100'
                          }`}>
                            <span className="font-bold text-sm">
                              {stage.percentage}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{stage.status}</h4>
                          <p className="text-gray-700 text-sm">{stage.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="flex items-start">
                      <Info className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-2">How Progress is Calculated</h4>
                        <ul className="text-blue-800 space-y-1 text-sm">
                          <li>• <strong>Status Keywords:</strong> We analyze your case status for key processing terms</li>
                          <li>• <strong>Timeline Analysis:</strong> Compare your case timeline to typical processing</li>
                          <li>• <strong>Form-Specific Logic:</strong> Different calculations for H1B, I-140, I-485, etc.</li>
                          <li>• <strong>Approved Cases:</strong> Always show 100% with congratulations message</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Analytics Charts */}
            <section id="analytics">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <PieChart className="h-8 w-8 mr-3 text-purple-600" />
                  Analytics Charts Explained
                </h2>
                <div className="space-y-8">
                  <p className="text-lg text-gray-700">
                    Our analytics provide deep insights into USCIS processing patterns, helping you understand 
                    your case in context of broader immigration trends.
                  </p>
                  
                  <div className="grid gap-6">
                    {analyticsCharts.map((chart, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">{chart.chart}</h4>
                        <p className="text-gray-700 mb-4">{chart.purpose}</p>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Color Meanings</h5>
                            <ul className="space-y-1 text-sm">
                              {Object.entries(chart.colors).map(([color, meaning]) => (
                                <li key={color} className="flex items-center">
                                  <div className="w-3 h-3 rounded-full mr-2" 
                                       style={{ backgroundColor: color.includes('Green') ? '#10b981' : 
                                                               color.includes('Yellow') ? '#f59e0b' :
                                                               color.includes('Blue') ? '#3b82f6' :
                                                               color.includes('Red') ? '#ef4444' :
                                                               color.includes('Purple') ? '#8b5cf6' : '#6b7280' }}>
                                  </div>
                                  <span className="text-gray-700"><strong>{color}:</strong> {meaning}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">Data Source & Interpretation</h5>
                            <p className="text-sm text-gray-600 mb-2">
                              <strong>Source:</strong> {chart.dataSource}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>How to Read:</strong> {chart.interpretation}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </section>

            {/* Color Meanings */}
            <section id="colors">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Target className="h-8 w-8 mr-3 text-orange-600" />
                  Color System Guide
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    We use a consistent color system throughout the dashboard to help you quickly understand 
                    information at a glance.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {colorMeanings.map((color, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className={`w-8 h-8 ${color.color} rounded-lg`}></div>
                          <h4 className="text-lg font-semibold text-gray-900">{color.name}</h4>
                        </div>
                        
                        <p className={`${color.textColor} font-medium mb-3`}>
                          {color.meaning}
                        </p>
                        
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Used For:</h5>
                          <ul className="space-y-1">
                            {color.examples.map((example, exIndex) => (
                              <li key={exIndex} className="text-sm text-gray-700 flex items-center">
                                <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                                {example}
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

            {/* Key Features */}
            <section id="features">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Settings className="h-8 w-8 mr-3 text-gray-600" />
                  Dashboard Features Explained
                </h2>
                <div className="space-y-6">
                  {dashboardFeatures.map((feature, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center`}>
                          <feature.icon className="h-6 w-6" />
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.feature}</h4>
                          <p className="text-gray-700 mb-3">{feature.description}</p>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-900">Location: </span>
                              <span className="text-gray-600">{feature.location}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-900">How It's Calculated: </span>
                              <span className="text-gray-600">{feature.calculation}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            {/* Notifications */}
            <section id="notifications">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Bell className="h-8 w-8 mr-3 text-blue-600" />
                  Notifications & Alerts
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-gray-700">
                    Stay informed about your case with our notification system that provides timely updates 
                    and important alerts.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center space-x-3 mb-3">
                        <CheckCircle className="h-6 w-6 text-blue-600" />
                        <h4 className="font-semibold text-blue-900">Status Updates</h4>
                      </div>
                      <p className="text-blue-800 text-sm mb-2">
                        Get notified when your case status changes in the USCIS system.
                      </p>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        Toast Notifications
                      </Badge>
                    </div>
                    
                    <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-3 mb-3">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        <h4 className="font-semibold text-green-900">Processing Updates</h4>
                      </div>
                      <p className="text-green-800 text-sm mb-2">
                        Alerts about processing time changes and new USCIS data.
                      </p>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Weekly Updates
                      </Badge>
                    </div>
                    
                    <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-center space-x-3 mb-3">
                        <AlertCircle className="h-6 w-6 text-yellow-600" />
                        <h4 className="font-semibold text-yellow-900">Important Alerts</h4>
                      </div>
                      <p className="text-yellow-800 text-sm mb-2">
                        Critical updates like RFE deadlines and policy changes.
                      </p>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Immediate
                      </Badge>
                    </div>
                    
                    <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center space-x-3 mb-3">
                        <Activity className="h-6 w-6 text-purple-600" />
                        <h4 className="font-semibold text-purple-900">Analytics Insights</h4>
                      </div>
                      <p className="text-purple-800 text-sm mb-2">
                        New insights and trends that might affect your case.
                      </p>
                      <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                        Monthly Reports
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Pro Tips */}
            <section id="tips">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Lightbulb className="h-8 w-8 mr-3 text-yellow-600" />
                  Pro Tips & Best Practices
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Dashboard Usage Tips</h4>
                    
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-blue-900 mb-1">Check Status Weekly</h5>
                          <p className="text-blue-800 text-sm">
                            Use the "Check Status" button once a week to get the latest updates from USCIS.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start space-x-3">
                        <TrendingUp className="h-5 w-5 text-green-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-green-900 mb-1">Monitor Analytics</h5>
                          <p className="text-green-800 text-sm">
                            Review the analytics tab monthly to understand processing trends for your case type.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-start space-x-3">
                        <BarChart3 className="h-5 w-5 text-purple-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-purple-900 mb-1">Use Processing Insights</h5>
                          <p className="text-purple-800 text-sm">
                            Pay attention to "Your Odds" and processing time estimates to plan accordingly.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Troubleshooting</h4>
                    
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-start space-x-3">
                        <AlertCircle className="h-5 w-5 text-red-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-red-900 mb-1">Status Check Failed</h5>
                          <p className="text-red-800 text-sm">
                            If status checking fails, wait 5 minutes and try again. USCIS systems have rate limits.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div className="flex items-start space-x-3">
                        <Clock className="h-5 w-5 text-yellow-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-yellow-900 mb-1">Incorrect Progress</h5>
                          <p className="text-yellow-800 text-sm">
                            Progress is calculated automatically. If it seems wrong, check your latest status update.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start space-x-3">
                        <Search className="h-5 w-5 text-gray-600 mt-1" />
                        <div>
                          <h5 className="font-medium text-gray-900 mb-1">Missing Data</h5>
                          <p className="text-gray-800 text-sm">
                            Some analytics may not be available for newer form types or service centers.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* CTA Section */}
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Need More Help?</h3>
              <p className="text-gray-600 mb-6">
                Can't find what you're looking for? Check out our comprehensive visa guides or visit your dashboard.
              </p>
              <div className="space-x-4">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Go to Dashboard
                  </Button>
                </Link>
                <Link href="/guides">
                  <Button size="lg" variant="outline">
                    View Guides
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