import { NextRequest, NextResponse } from 'next/server'

// Test endpoint to verify all automation systems are working
export async function GET(request: NextRequest) {
  try {
    const results = {
      timestamp: new Date().toISOString(),
      tests: {
        database_connection: false,
        environment_variables: false,
        cron_endpoints: false
      },
      details: {}
    }

    // Test 1: Database Connection
    try {
      const { createClient } = await import('@supabase/supabase-js')
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      )
      
      const { data, error } = await supabase
        .from('user_preferences')
        .select('count')
        .limit(1)
        
      if (!error) {
        results.tests.database_connection = true
        results.details.database = 'Connection successful, notification tables accessible'
      } else {
        results.details.database = `Database error: ${error.message}`
      }
    } catch (error) {
      results.details.database = `Database connection failed: ${error}`
    }

    // Test 2: Environment Variables
    const requiredEnvVars = [
      'NEXT_PUBLIC_SUPABASE_URL',
      'SUPABASE_SERVICE_ROLE_KEY'
    ]
    
    const optionalEnvVars = [
      'CRON_SECRET',
      'ADMIN_API_KEY'
    ]

    const missingRequired = requiredEnvVars.filter(envVar => !process.env[envVar])
    const missingOptional = optionalEnvVars.filter(envVar => !process.env[envVar])

    if (missingRequired.length === 0) {
      results.tests.environment_variables = true
      results.details.environment = {
        required: 'All required environment variables present',
        optional: missingOptional.length > 0 
          ? `Missing optional: ${missingOptional.join(', ')}` 
          : 'All optional environment variables present'
      }
    } else {
      results.details.environment = `Missing required variables: ${missingRequired.join(', ')}`
    }

    // Test 3: Cron Endpoints Accessibility
    try {
      // Test if our automation classes can be imported
      const { default: automatedDataUpdater } = await import('@/lib/automated-data-updater')
      const { default: backgroundStatusMonitor } = await import('@/lib/background-status-monitor')
      const { default: notificationService } = await import('@/lib/notification-service')
      
      results.tests.cron_endpoints = true
      results.details.cron_endpoints = 'All automation services can be imported successfully'
    } catch (error) {
      results.details.cron_endpoints = `Import error: ${error}`
    }

    // Overall status
    const allTestsPassed = Object.values(results.tests).every(test => test === true)
    
    return NextResponse.json({
      status: allTestsPassed ? 'ready' : 'setup_required',
      message: allTestsPassed 
        ? '🚀 All automation systems are ready!'
        : '⚠️ Some setup steps are still needed',
      ...results
    })

  } catch (error) {
    return NextResponse.json({
      status: 'error',
      message: 'Failed to test automation systems',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}