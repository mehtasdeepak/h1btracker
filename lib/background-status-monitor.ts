import { createClient } from '@supabase/supabase-js'
import uscisChecker from './uscis-api-alternative'

interface CaseToCheck {
  id: string
  receipt_number: string
  user_id: string
  current_status: string
  last_checked_at: string
  form_type?: string
}

interface StatusUpdate {
  caseId: string
  oldStatus: string
  newStatus: string
  userId: string
  receiptNumber: string
}

/**
 * Background status monitoring system
 * Automatically checks case statuses and detects changes
 */
export class BackgroundStatusMonitor {
  private supabase
  private statusChecker = uscisChecker
  private isProcessing = false
  
  constructor() {
    this.supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    // statusChecker already initialized as singleton
  }

  /**
   * Main function to check all user cases for status updates
   * Called daily via cron job
   */
  async checkAllCases(): Promise<{ 
    success: boolean; 
    casesChecked: number; 
    statusUpdates: number; 
    errors: number 
  }> {
    if (this.isProcessing) {
      console.log('⏸️ Status monitoring already in progress, skipping...')
      return { success: false, casesChecked: 0, statusUpdates: 0, errors: 0 }
    }

    this.isProcessing = true
    
    try {
      console.log('🔍 Starting background status monitoring...')
      
      // Get all cases that need checking
      const casesToCheck = await this.getCasesToCheck()
      console.log(`📋 Found ${casesToCheck.length} cases to check`)

      if (casesToCheck.length === 0) {
        this.isProcessing = false
        return { success: true, casesChecked: 0, statusUpdates: 0, errors: 0 }
      }

      const results = await this.processCasesInBatches(casesToCheck)
      
      // Log results
      console.log(`✅ Status monitoring completed:`, results)
      
      this.isProcessing = false
      return results

    } catch (error) {
      console.error('💥 Critical error in background status monitoring:', error)
      this.isProcessing = false
      throw error
    }
  }

  /**
   * Get cases that need status checking
   * Priority: cases not checked in 24+ hours, active cases first
   */
  private async getCasesToCheck(): Promise<CaseToCheck[]> {
    const oneDayAgo = new Date()
    oneDayAgo.setHours(oneDayAgo.getHours() - 24)

    const { data: cases, error } = await this.supabase
      .from('cases')
      .select('id, receipt_number, user_id, current_status, last_checked_at, form_type')
      .or(`last_checked_at.is.null,last_checked_at.lt.${oneDayAgo.toISOString()}`)
      .not('current_status', 'ilike', '%approved%')
      .not('current_status', 'ilike', '%denied%')
      .not('current_status', 'ilike', '%closed%')
      .order('last_checked_at', { ascending: true, nullsFirst: true })
      .limit(100) // Limit to 100 cases per run to avoid overwhelming USCIS

    if (error) {
      throw new Error(`Failed to fetch cases: ${error.message}`)
    }

    return cases || []
  }

  /**
   * Process cases in small batches with rate limiting
   */
  private async processCasesInBatches(cases: CaseToCheck[]): Promise<{
    success: boolean;
    casesChecked: number;
    statusUpdates: number;
    errors: number;
  }> {
    const BATCH_SIZE = 5 // Process 5 cases at a time
    const BATCH_DELAY = 10000 // 10 seconds between batches
    
    let totalChecked = 0
    let totalUpdates = 0
    let totalErrors = 0
    const statusUpdates: StatusUpdate[] = []

    // Process in batches
    for (let i = 0; i < cases.length; i += BATCH_SIZE) {
      const batch = cases.slice(i, i + BATCH_SIZE)
      console.log(`🔄 Processing batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(cases.length / BATCH_SIZE)}`)

      // Process batch concurrently but with individual error handling
      const batchResults = await Promise.allSettled(
        batch.map(case_ => this.checkSingleCase(case_))
      )

      // Analyze results
      for (let j = 0; j < batchResults.length; j++) {
        totalChecked++
        
        if (batchResults[j].status === 'fulfilled') {
          const result = (batchResults[j] as PromiseFulfilledResult<StatusUpdate | null>).value
          if (result) {
            statusUpdates.push(result)
            totalUpdates++
          }
        } else {
          totalErrors++
          console.error(`❌ Error checking case ${batch[j].receipt_number}:`, 
            (batchResults[j] as PromiseRejectedResult).reason)
        }
      }

      // Rate limiting delay between batches
      if (i + BATCH_SIZE < cases.length) {
        console.log(`⏳ Waiting ${BATCH_DELAY / 1000}s before next batch...`)
        await this.delay(BATCH_DELAY)
      }
    }

    // Send notifications for status updates
    if (statusUpdates.length > 0) {
      await this.sendStatusChangeNotifications(statusUpdates)
    }

    return {
      success: totalErrors < totalChecked / 2, // Success if less than 50% errors
      casesChecked: totalChecked,
      statusUpdates: totalUpdates,
      errors: totalErrors
    }
  }

  /**
   * Check a single case for status updates
   */
  private async checkSingleCase(case_: CaseToCheck): Promise<StatusUpdate | null> {
    try {
      console.log(`🔍 Checking case ${case_.receipt_number}...`)
      
      // Check status with USCIS
      const statusResult = await this.statusChecker.checkCaseStatusWithFallbacks(case_.receipt_number)
      
      if (!statusResult.success || !statusResult.data) {
        throw new Error(`Status check failed: ${statusResult.error}`)
      }

      const newStatus = statusResult.data.status
      const oldStatus = case_.current_status

      // Update last_checked_at regardless of status change
      await this.updateLastChecked(case_.id)

      // Check if status changed
      if (this.hasStatusChanged(oldStatus, newStatus)) {
        console.log(`🔄 Status change detected for ${case_.receipt_number}: "${oldStatus}" → "${newStatus}"`)
        
        // Update case with new status
        await this.updateCaseStatus(case_.id, newStatus, statusResult.data)
        
        return {
          caseId: case_.id,
          oldStatus,
          newStatus,
          userId: case_.user_id,
          receiptNumber: case_.receipt_number
        }
      }

      return null // No status change

    } catch (error) {
      console.error(`❌ Error checking case ${case_.receipt_number}:`, error)
      
      // Update last_checked_at even for failed attempts to avoid infinite retries
      await this.updateLastChecked(case_.id)
      
      throw error
    }
  }

  /**
   * Update case status in database
   */
  private async updateCaseStatus(caseId: string, newStatus: string, statusData: any): Promise<void> {
    const updateData = {
      current_status: newStatus,
      last_update: statusData.lastUpdate || new Date().toISOString(),
      status_history: statusData.history || null,
      updated_at: new Date().toISOString()
    }

    const { error } = await this.supabase
      .from('cases')
      .update(updateData)
      .eq('id', caseId)

    if (error) {
      throw new Error(`Failed to update case status: ${error.message}`)
    }
  }

  /**
   * Update last_checked_at timestamp
   */
  private async updateLastChecked(caseId: string): Promise<void> {
    const { error } = await this.supabase
      .from('cases')
      .update({ 
        last_checked_at: new Date().toISOString() 
      })
      .eq('id', caseId)

    if (error) {
      console.error(`Failed to update last_checked_at for case ${caseId}:`, error)
    }
  }

  /**
   * Check if status has meaningfully changed
   */
  private hasStatusChanged(oldStatus: string, newStatus: string): boolean {
    if (!oldStatus || !newStatus) return false
    
    // Normalize statuses for comparison
    const normalize = (status: string) => 
      status.toLowerCase().trim().replace(/[^\w\s]/g, '').replace(/\s+/g, ' ')
    
    const oldNormalized = normalize(oldStatus)
    const newNormalized = normalize(newStatus)
    
    return oldNormalized !== newNormalized
  }

  /**
   * Send notifications for status changes
   * This will be implemented in the notifications system
   */
  private async sendStatusChangeNotifications(statusUpdates: StatusUpdate[]): Promise<void> {
    console.log(`📬 Sending ${statusUpdates.length} status change notifications...`)
    
    // For now, just log the notifications
    // This will be replaced with actual email/SMS sending
    for (const update of statusUpdates) {
      console.log(`📧 Notification queued for user ${update.userId}: Case ${update.receiptNumber} status changed from "${update.oldStatus}" to "${update.newStatus}"`)
    }
    
    // TODO: Integrate with email service (SendGrid, Resend) and SMS service (Twilio)
    // TODO: Check user notification preferences
    // TODO: Queue notifications for batch sending
  }

  /**
   * Utility function for delays
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

// Export singleton instance
const backgroundStatusMonitor = new BackgroundStatusMonitor()
export default backgroundStatusMonitor