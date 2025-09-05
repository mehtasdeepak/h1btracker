import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase'
import USCISScraper from '@/lib/uscis-scraper'
import USCISAlternativeChecker from '@/lib/uscis-api-alternative'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createSupabaseServerClient()
    
    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get the case
    const { data: case_, error: caseError } = await supabase
      .from('cases')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (caseError || !case_) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 })
    }

    // Check if user can perform status checks (rate limiting)
    const lastCheck = new Date(case_.last_checked_at || 0)
    const now = new Date()
    const timeSinceLastCheck = now.getTime() - lastCheck.getTime()
    const minInterval = 5 * 60 * 1000 // 5 minutes

    if (timeSinceLastCheck < minInterval) {
      const waitTime = Math.ceil((minInterval - timeSinceLastCheck) / 1000 / 60)
      return NextResponse.json({
        error: `Please wait ${waitTime} minutes before checking status again`,
        canRetryAt: new Date(lastCheck.getTime() + minInterval).toISOString()
      }, { status: 429 })
    }

    // Perform the status check
    console.log(`Checking status for case ${case_.receipt_number}...`)
    
    // Try the alternative checker first (more reliable for demo)
    let statusResult = await USCISAlternativeChecker.checkCaseStatusWithFallbacks(case_.receipt_number)
    
    // If alternative fails, try direct scraping
    if (!statusResult.success) {
      console.log('Alternative checker failed, trying direct USCIS scraping...')
      const scraper = USCISScraper
      statusResult = await scraper.checkCaseStatus(case_.receipt_number)
    }

    if (!statusResult.success) {
      // Update last checked time even for failed attempts
      await supabase
        .from('cases')
        .update({ 
          last_checked_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id)

      return NextResponse.json({
        success: false,
        error: statusResult.error || 'Failed to check case status',
        lastChecked: statusResult.lastChecked
      }, { status: 400 })
    }

    // Check if status actually changed
    const statusChanged = case_.current_status !== statusResult.currentStatus

    // Update the case with new status
    const { error: updateError } = await supabase
      .from('cases')
      .update({
        current_status: statusResult.currentStatus,
        last_checked_at: statusResult.lastChecked,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)

    if (updateError) {
      console.error('Failed to update case:', updateError)
      return NextResponse.json({ error: 'Failed to update case' }, { status: 500 })
    }

    // Add to case history if status changed
    if (statusChanged && statusResult.currentStatus) {
      const { error: historyError } = await supabase
        .from('case_history')
        .insert({
          case_id: id,
          status: statusResult.currentStatus,
          status_date: statusResult.statusDate,
          description: statusResult.description,
          source: 'USCIS',
          is_verified: true
        })

      if (historyError) {
        console.error('Failed to add case history:', historyError)
        // Continue anyway
      }
    }

    // Return success response
    return NextResponse.json({
      success: true,
      statusChanged,
      currentStatus: statusResult.currentStatus,
      statusDate: statusResult.statusDate,
      description: statusResult.description,
      lastChecked: statusResult.lastChecked,
      serviceCenter: statusResult.serviceCenter,
      formType: statusResult.formType
    })

  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json({
      error: 'Internal server error while checking status'
    }, { status: 500 })
  }
}