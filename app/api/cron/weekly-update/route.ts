import { NextRequest, NextResponse } from 'next/server'
import automatedDataUpdater from '@/lib/automated-data-updater'

// This endpoint is called weekly by Vercel Cron Jobs
// Add to vercel.json: "crons": [{ "path": "/api/cron/weekly-update", "schedule": "0 2 * * 1" }]
export async function GET(request: NextRequest) {
  try {
    // Verify the request is coming from Vercel Cron or has proper authorization
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('🕐 Weekly cron job triggered at:', new Date().toISOString())
    
    // Start the automated data update process
    const startTime = Date.now()
    const success = await automatedDataUpdater.updateAllData()
    const duration = Date.now() - startTime

    if (success) {
      const response = {
        success: true,
        message: 'Weekly data update completed successfully',
        duration: `${Math.round(duration / 1000)}s`,
        timestamp: new Date().toISOString(),
        updated_tables: ['processing_statistics', 'processing_times', 'case_trends']
      }

      console.log('✅ Weekly update successful:', response)
      return NextResponse.json(response)
    } else {
      const response = {
        success: false,
        message: 'Weekly data update failed',
        duration: `${Math.round(duration / 1000)}s`,
        timestamp: new Date().toISOString()
      }

      console.error('❌ Weekly update failed:', response)
      return NextResponse.json(response, { status: 500 })
    }

  } catch (error) {
    console.error('💥 Critical error in weekly cron job:', error)
    
    return NextResponse.json({
      success: false,
      error: 'Critical error during weekly update',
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

    console.log('🔧 Manual weekly update triggered by admin')
    
    const startTime = Date.now()
    const success = await automatedDataUpdater.updateAllData()
    const duration = Date.now() - startTime

    return NextResponse.json({
      success,
      message: success ? 'Manual data update completed' : 'Manual data update failed',
      duration: `${Math.round(duration / 1000)}s`,
      timestamp: new Date().toISOString(),
      trigger: 'manual'
    }, { status: success ? 200 : 500 })

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error during manual update',
      message: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}