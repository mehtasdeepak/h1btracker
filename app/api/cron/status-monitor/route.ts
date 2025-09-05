import { NextRequest, NextResponse } from 'next/server'
import backgroundStatusMonitor from '@/lib/background-status-monitor'

// This endpoint is called daily by Vercel Cron Jobs to check case statuses
export async function GET(request: NextRequest) {
  try {
    // Verify the request is coming from Vercel Cron or has proper authorization
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('🕐 Daily status monitoring cron job triggered at:', new Date().toISOString())
    
    // Start the background status monitoring process
    const startTime = Date.now()
    const results = await backgroundStatusMonitor.checkAllCases()
    const duration = Date.now() - startTime

    const response = {
      success: results.success,
      message: results.success 
        ? 'Daily status monitoring completed successfully' 
        : 'Daily status monitoring completed with errors',
      duration: `${Math.round(duration / 1000)}s`,
      timestamp: new Date().toISOString(),
      stats: {
        casesChecked: results.casesChecked,
        statusUpdates: results.statusUpdates,
        errors: results.errors,
        errorRate: results.casesChecked > 0 ? Math.round((results.errors / results.casesChecked) * 100) : 0
      }
    }

    console.log('✅ Daily status monitoring result:', response)
    
    return NextResponse.json(response, { 
      status: results.success ? 200 : 207 // 207 = Multi-Status (partial success)
    })

  } catch (error) {
    console.error('💥 Critical error in status monitoring cron job:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Critical error during status monitoring',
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

    console.log('🔧 Manual status monitoring triggered by admin')
    
    const startTime = Date.now()
    const results = await backgroundStatusMonitor.checkAllCases()
    const duration = Date.now() - startTime

    return NextResponse.json({
      success: results.success,
      message: 'Manual status monitoring completed',
      duration: `${Math.round(duration / 1000)}s`,
      timestamp: new Date().toISOString(),
      trigger: 'manual',
      stats: {
        casesChecked: results.casesChecked,
        statusUpdates: results.statusUpdates,
        errors: results.errors,
        errorRate: results.casesChecked > 0 ? Math.round((results.errors / results.casesChecked) * 100) : 0
      }
    }, { status: results.success ? 200 : 207 })

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error during manual status monitoring',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}