import { NextRequest, NextResponse } from 'next/server'
import notificationService from '@/lib/notification-service'

// This endpoint is called weekly by Vercel Cron Jobs to send weekly reports
export async function GET(request: NextRequest) {
  try {
    // Verify the request is coming from Vercel Cron or has proper authorization
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('🕐 Weekly reports cron job triggered at:', new Date().toISOString())
    
    // Send weekly reports to all subscribed users
    const startTime = Date.now()
    const results = await notificationService.sendWeeklyReports()
    const duration = Date.now() - startTime

    const response = {
      success: true,
      message: 'Weekly reports sent successfully',
      duration: `${Math.round(duration / 1000)}s`,
      timestamp: new Date().toISOString(),
      stats: {
        reportsSent: results.sent,
        reportsFailed: results.failed,
        successRate: results.sent + results.failed > 0 
          ? Math.round((results.sent / (results.sent + results.failed)) * 100) 
          : 0
      }
    }

    console.log('📊 Weekly reports completed:', response)
    
    return NextResponse.json(response)

  } catch (error) {
    console.error('💥 Critical error in weekly reports cron job:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Critical error during weekly reports',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}

// Allow POST for manual triggering (with authentication)
export async function POST(request: NextRequest) {
  try {
    // Check for API key or admin authentication
    const authHeader = request.headers.get('authorization')
    const apiKey = process.env.ADMIN_API_KEY
    
    if (!authHeader || authHeader !== `Bearer ${apiKey}`) {
      return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 401 })
    }

    console.log('🔧 Manual weekly reports triggered by admin')
    
    const startTime = Date.now()
    const results = await notificationService.sendWeeklyReports()
    const duration = Date.now() - startTime

    return NextResponse.json({
      success: true,
      message: 'Manual weekly reports completed',
      duration: `${Math.round(duration / 1000)}s`,
      timestamp: new Date().toISOString(),
      trigger: 'manual',
      stats: {
        reportsSent: results.sent,
        reportsFailed: results.failed,
        successRate: results.sent + results.failed > 0 
          ? Math.round((results.sent / (results.sent + results.failed)) * 100) 
          : 0
      }
    })

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error during manual weekly reports',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}