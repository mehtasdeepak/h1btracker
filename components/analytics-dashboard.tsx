"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Users, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  BarChart3,
  Calendar,
  Target,
  Activity,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react'

interface AnalyticsData {
  formType: string
  serviceCenter: string
  lastUpdated: string
  currentQuarter: {
    totalReceived: number
    totalCompleted: number
    approved: number
    denied: number
    rfeIssued: number
    pending: number
    approvalRate: number
    rfeRate: number
    denialRate: number
    medianProcessingTime: number
  }
  processingTimes: {
    median: number
    percentile80th: number
    percentile93rd: number
    lastUpdated: string
  } | null
  trends: {
    daily: Array<{
      date: string
      received: number
      approved: number
      denied: number
      rfe: number
      processingSpeedTrend: string
      approvalRateTrend: string
    }>
    summary: {
      avgDailyReceived: number
      avgDailyApproved: number
      avgDailyDenied: number
      avgDailyRfe: number
    }
  }
  insights: {
    backlogTrend: string
    processingSpeed: string
    approvalOutlook: string
    recommendedAction: string
    keyMetrics: {
      approvalRate: string
      rfeRate: string
      medianProcessingTime: string
      currentBacklog: string
    }
  }
}

interface AnalyticsDashboardProps {
  formType: string
  serviceCenter: string
}

export function AnalyticsDashboard({ formType, serviceCenter }: AnalyticsDashboardProps) {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAnalyticsData()
  }, [formType, serviceCenter])

  const fetchAnalyticsData = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch(`/api/analytics/${formType}/${serviceCenter}`)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch analytics data')
      }

      setAnalyticsData(result.data)
    } catch (error) {
      console.error('Error fetching analytics:', error)
      setError(error instanceof Error ? error.message : 'Unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-64 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <XCircle className="h-8 w-8 text-red-600" />
            <div>
              <h3 className="text-lg font-semibold text-red-900">Failed to Load Analytics</h3>
              <p className="text-red-700 mt-1">{error}</p>
              <button 
                onClick={fetchAnalyticsData}
                className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!analyticsData) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No analytics data available</p>
        </CardContent>
      </Card>
    )
  }

  const { currentQuarter, processingTimes, trends, insights } = analyticsData

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">USCIS Analytics</h2>
          <p className="text-gray-600 mt-1">
            {formType} • {getServiceCenterName(serviceCenter)} 
            <span className="ml-2 text-sm">
              Last updated: {new Date(analyticsData.lastUpdated).toLocaleDateString()}
            </span>
          </p>
        </div>
        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
          FY 2024 Data
        </Badge>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Total Applications */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <Badge variant="outline" className="text-xs">This Quarter</Badge>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-900">
                {currentQuarter.totalReceived.toLocaleString()}
              </p>
              <p className="text-sm text-blue-700 mt-1">Total Applications</p>
              <div className="flex items-center mt-2">
                <div className="text-xs text-blue-600">
                  {currentQuarter.totalCompleted.toLocaleString()} completed
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Approval Rate */}
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-600 rounded-lg">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center">
                {getTrendIcon(insights.approvalOutlook)}
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-900">
                {currentQuarter.approvalRate}%
              </p>
              <p className="text-sm text-green-700 mt-1">Approval Rate</p>
              <div className="mt-2">
                <Progress value={currentQuarter.approvalRate} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing Time */}
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-orange-600 rounded-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <Badge 
                variant="outline" 
                className={`text-xs ${getProcessingSpeedBadgeClass(insights.processingSpeed)}`}
              >
                {insights.processingSpeed}
              </Badge>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-900">
                {currentQuarter.medianProcessingTime}
              </p>
              <p className="text-sm text-orange-700 mt-1">Median Days</p>
              <div className="text-xs text-orange-600 mt-2">
                {processingTimes?.percentile80th} days (80th percentile)
              </div>
            </div>
          </CardContent>
        </Card>

        {/* RFE Rate */}
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-yellow-600 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <Badge variant="outline" className="text-xs">
                RFE Risk
              </Badge>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-900">
                {currentQuarter.rfeRate}%
              </p>
              <p className="text-sm text-yellow-700 mt-1">RFE Rate</p>
              <div className="mt-2">
                <Progress value={currentQuarter.rfeRate} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Case Volume Breakdown */}
        <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Case Volume Breakdown</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Approved */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Approved</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">
                      {currentQuarter.approved.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({currentQuarter.approvalRate}%)
                    </span>
                  </div>
                </div>
                <Progress value={currentQuarter.approvalRate} className="h-2" />
              </div>

              {/* Pending */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Pending</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">
                      {currentQuarter.pending.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({Math.round((currentQuarter.pending / currentQuarter.totalReceived) * 100)}%)
                    </span>
                  </div>
                </div>
                <Progress value={(currentQuarter.pending / currentQuarter.totalReceived) * 100} className="h-2" />
              </div>

              {/* RFE Issued */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">RFE Issued</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">
                      {currentQuarter.rfeIssued.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({currentQuarter.rfeRate}%)
                    </span>
                  </div>
                </div>
                <Progress value={currentQuarter.rfeRate} className="h-2" />
              </div>

              {/* Denied */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Denied</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">
                      {currentQuarter.denied.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({currentQuarter.denialRate}%)
                    </span>
                  </div>
                </div>
                <Progress value={currentQuarter.denialRate} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Processing Timeline Analysis */}
        <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Processing Timeline</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {processingTimes && (
                <>
                  {/* Timeline Ranges */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">50% of cases (Median)</span>
                      <span className="font-semibold">{processingTimes.median} days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">80% of cases</span>
                      <span className="font-semibold">{processingTimes.percentile80th} days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">93% of cases</span>
                      <span className="font-semibold">{processingTimes.percentile93rd} days</span>
                    </div>
                  </div>

                  {/* Visual Timeline */}
                  <div className="bg-gray-50 rounded-lg p-4 mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                      <span>0 days</span>
                      <span>Median ({processingTimes.median}d)</span>
                      <span>93rd percentile ({processingTimes.percentile93rd}d)</span>
                    </div>
                    <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="absolute left-0 h-full bg-green-500 rounded-l-full"
                        style={{ width: '50%' }}
                      ></div>
                      <div 
                        className="absolute h-full bg-yellow-400"
                        style={{ left: '50%', width: '30%' }}
                      ></div>
                      <div 
                        className="absolute h-full bg-red-400 rounded-r-full"
                        style={{ left: '80%', width: '20%' }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Fast</span>
                      <span>Average</span>
                      <span>Slow</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights & Recommendations */}
      <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>AI Insights & Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getInsightBadgeClass(insights.approvalOutlook)}`}>
                  <Target className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Approval Outlook</p>
                  <p className="text-sm text-gray-600 capitalize">{insights.approvalOutlook}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getInsightBadgeClass(insights.processingSpeed)}`}>
                  <Clock className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Processing Speed</p>
                  <p className="text-sm text-gray-600 capitalize">{insights.processingSpeed}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getTrendBadgeClass(insights.backlogTrend)}`}>
                  {getTrendIcon(insights.backlogTrend)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">Backlog Trend</p>
                  <p className="text-sm text-gray-600 capitalize">{insights.backlogTrend}</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">💡 Recommendation</h4>
              <p className="text-sm text-blue-800">{insights.recommendedAction}</p>
              
              <div className="mt-4 pt-4 border-t border-blue-200">
                <p className="text-xs text-blue-700 font-medium mb-2">Key Numbers:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>Approval: {insights.keyMetrics.approvalRate}</div>
                  <div>RFE Rate: {insights.keyMetrics.rfeRate}</div>
                  <div>Processing: {insights.keyMetrics.medianProcessingTime}</div>
                  <div>Backlog: {insights.keyMetrics.currentBacklog}</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Source Notice */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-500">
          Data sourced from USCIS public reports and processing time data. 
          Updated weekly. Last refresh: {new Date(analyticsData.lastUpdated).toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}

// Helper functions
function getServiceCenterName(code: string): string {
  const names: { [key: string]: string } = {
    'MSC': 'National Benefits Center',
    'EAC': 'Vermont Service Center',
    'NBC': 'National Benefits Center',
    'WAC': 'California Service Center',
    'TSC': 'Texas Service Center',
    'VSC': 'Vermont Service Center',
    'CSC': 'California Service Center',
    'NSC': 'Nebraska Service Center',
    'PSC': 'Potomac Service Center',
    'YSC': 'Potomac Service Center',
    'IOE': 'USCIS Electronic Immigration System',
    'LIN': 'Nebraska Service Center',
    'SRC': 'Texas Service Center'
  }
  return names[code] || code
}

function getTrendIcon(trend: string) {
  switch (trend.toLowerCase()) {
    case 'increasing':
    case 'faster':
    case 'excellent':
      return <ArrowUp className="h-4 w-4 text-green-600" />
    case 'decreasing':
    case 'slower':
    case 'concerning':
      return <ArrowDown className="h-4 w-4 text-red-600" />
    default:
      return <Minus className="h-4 w-4 text-gray-600" />
  }
}

function getProcessingSpeedBadgeClass(speed: string): string {
  switch (speed.toLowerCase()) {
    case 'fast':
      return 'text-green-700 border-green-300 bg-green-50'
    case 'slow':
      return 'text-red-700 border-red-300 bg-red-50'
    default:
      return 'text-blue-700 border-blue-300 bg-blue-50'
  }
}

function getInsightBadgeClass(insight: string): string {
  switch (insight.toLowerCase()) {
    case 'excellent':
    case 'fast':
    case 'good':
      return 'bg-green-600'
    case 'concerning':
    case 'slow':
      return 'bg-red-600'
    default:
      return 'bg-blue-600'
  }
}

function getTrendBadgeClass(trend: string): string {
  switch (trend.toLowerCase()) {
    case 'increasing':
    case 'decreasing':
      return 'bg-orange-600'
    default:
      return 'bg-blue-600'
  }
}