import { NextRequest, NextResponse } from 'next/server'
import USCISAnalyticsFetcher from '@/lib/uscis-analytics-fetcher'

// This endpoint allows manual triggering of analytics data updates
// In production, this would be called by a cron job or webhook
export async function POST(request: NextRequest) {
  try {
    // Optional: Add authentication/API key check here
    // const authHeader = request.headers.get('authorization')
    // if (authHeader !== `Bearer ${process.env.ANALYTICS_UPDATE_API_KEY}`) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    console.log('Starting manual analytics data update...')
    
    const success = await USCISAnalyticsFetcher.updateAllAnalyticsData()

    if (success) {
      return NextResponse.json({
        success: true,
        message: 'Analytics data updated successfully',
        timestamp: new Date().toISOString()
      })
    } else {
      return NextResponse.json({
        success: false,
        message: 'Analytics data update failed',
        timestamp: new Date().toISOString()
      }, { status: 500 })
    }

  } catch (error) {
    console.error('Analytics update API error:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error during analytics update',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}

// Allow GET requests to check update status
export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Analytics update endpoint is ready',
    usage: 'POST to this endpoint to trigger analytics data update',
    timestamp: new Date().toISOString()
  })
}