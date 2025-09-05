import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import USCISAnalyticsFetcher from '@/lib/uscis-analytics-fetcher'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ formType: string; serviceCenter: string }> }
) {
  try {
    const { formType, serviceCenter } = await params
    const supabase = await createSupabaseServerClient()
    
    // Get current user (optional - analytics can be public)
    const { data: { user } } = await supabase.auth.getUser()

    // Validate parameters
    const validFormTypes = ['I-129', 'I-140', 'I-485']
    const validServiceCenters = ['MSC', 'EAC', 'NBC', 'WAC', 'TSC', 'VSC', 'CSC', 'NSC', 'PSC', 'YSC', 'IOE', 'LIN', 'SRC']

    if (!validFormTypes.includes(formType.toUpperCase()) || !validServiceCenters.includes(serviceCenter.toUpperCase())) {
      return NextResponse.json({ error: 'Invalid form type or service center' }, { status: 400 })
    }

    // Get analytics data from database
    const analyticsData = await USCISAnalyticsFetcher.getAnalyticsForCase(
      formType.toUpperCase(),
      serviceCenter.toUpperCase()
    )

    if (!analyticsData) {
      return NextResponse.json({ error: 'Failed to fetch analytics data' }, { status: 500 })
    }

    // Get current fiscal year data
    const currentStats = analyticsData.statistics[0]
    const processingTimes = analyticsData.processingTimes
    const trends = analyticsData.trends.slice(0, 30) // Last 30 days

    // Calculate additional insights
    const insights = calculateInsights(analyticsData)

    return NextResponse.json({
      success: true,
      data: {
        formType: formType.toUpperCase(),
        serviceCenter: serviceCenter.toUpperCase(),
        lastUpdated: currentStats?.updated_at || new Date().toISOString(),
        
        // Current quarter statistics
        currentQuarter: {
          totalReceived: currentStats?.total_cases_received || 0,
          totalCompleted: currentStats?.total_cases_completed || 0,
          approved: currentStats?.cases_approved || 0,
          denied: currentStats?.cases_denied || 0,
          rfeIssued: currentStats?.cases_rfe_issued || 0,
          pending: currentStats?.cases_pending || 0,
          approvalRate: currentStats?.approval_rate || 0,
          rfeRate: currentStats?.rfe_rate || 0,
          denialRate: currentStats?.denial_rate || 0,
          medianProcessingTime: currentStats?.median_processing_time || 0
        },

        // Processing times
        processingTimes: processingTimes ? {
          median: processingTimes.processing_time_50th_percentile,
          percentile80th: processingTimes.processing_time_80th_percentile,
          percentile93rd: processingTimes.processing_time_93rd_percentile,
          lastUpdated: processingTimes.extracted_at
        } : null,

        // Trends (last 30 days)
        trends: {
          daily: trends.map(trend => ({
            date: trend.trend_date,
            received: trend.cases_received_count,
            approved: trend.cases_approved_count,
            denied: trend.cases_denied_count,
            rfe: trend.cases_rfe_count,
            processingSpeedTrend: trend.processing_speed_trend,
            approvalRateTrend: trend.approval_rate_trend
          })),
          summary: {
            avgDailyReceived: trends.reduce((sum, t) => sum + (t.cases_received_count || 0), 0) / trends.length,
            avgDailyApproved: trends.reduce((sum, t) => sum + (t.cases_approved_count || 0), 0) / trends.length,
            avgDailyDenied: trends.reduce((sum, t) => sum + (t.cases_denied_count || 0), 0) / trends.length,
            avgDailyRfe: trends.reduce((sum, t) => sum + (t.cases_rfe_count || 0), 0) / trends.length
          }
        },

        // Calculated insights
        insights
      }
    })

  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json({
      error: 'Internal server error while fetching analytics'
    }, { status: 500 })
  }
}

function calculateInsights(analyticsData: any) {
  const stats = analyticsData.statistics
  const trends = analyticsData.trends

  if (!stats || stats.length === 0) {
    return {
      backlogTrend: 'STABLE',
      processingSpeed: 'AVERAGE',
      approvalOutlook: 'STABLE',
      recommendedAction: 'Monitor regularly'
    }
  }

  const currentStats = stats[0]
  const previousStats = stats[1]

  // Calculate backlog trend
  let backlogTrend = 'STABLE'
  if (previousStats) {
    const currentBacklog = currentStats.cases_pending
    const previousBacklog = previousStats.cases_pending
    if (currentBacklog > previousBacklog * 1.1) backlogTrend = 'INCREASING'
    else if (currentBacklog < previousBacklog * 0.9) backlogTrend = 'DECREASING'
  }

  // Processing speed analysis
  let processingSpeed = 'AVERAGE'
  const medianTime = currentStats.median_processing_time
  if (medianTime < 120) processingSpeed = 'FAST'
  else if (medianTime > 300) processingSpeed = 'SLOW'

  // Approval outlook
  let approvalOutlook = 'STABLE'
  const approvalRate = currentStats.approval_rate
  if (approvalRate > 90) approvalOutlook = 'EXCELLENT'
  else if (approvalRate > 80) approvalOutlook = 'GOOD'
  else if (approvalRate < 70) approvalOutlook = 'CONCERNING'

  // Recommended action
  let recommendedAction = 'Monitor regularly'
  if (currentStats.rfe_rate > 25) recommendedAction = 'Prepare for potential RFE'
  else if (approvalRate > 90 && medianTime < 180) recommendedAction = 'Outlook is positive'
  else if (backlogTrend === 'INCREASING') recommendedAction = 'Expect longer processing times'

  return {
    backlogTrend,
    processingSpeed,
    approvalOutlook,
    recommendedAction,
    keyMetrics: {
      approvalRate: `${approvalRate}%`,
      rfeRate: `${currentStats.rfe_rate}%`,
      medianProcessingTime: `${medianTime} days`,
      currentBacklog: currentStats.cases_pending?.toLocaleString() || '0'
    }
  }
}