import { createClient } from '@supabase/supabase-js'

interface NotificationPreferences {
  email_notifications: boolean
  sms_notifications: boolean
  status_change_alerts: boolean
  processing_updates: boolean
  rfe_reminders: boolean
  weekly_reports: boolean
}

interface StatusChangeNotification {
  userId: string
  caseId: string
  receiptNumber: string
  oldStatus: string
  newStatus: string
  userEmail: string
  userPhone?: string
  preferences: NotificationPreferences
}

interface NotificationTemplate {
  subject: string
  emailBody: string
  smsBody: string
}

/**
 * Comprehensive notification service for status changes and updates
 * Supports email and SMS notifications with user preferences
 */
export class NotificationService {
  private supabase

  constructor() {
    this.supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
  }

  /**
   * Send status change notification to user
   */
  async sendStatusChangeNotification(notification: StatusChangeNotification): Promise<boolean> {
    try {
      console.log(`📬 Sending status change notification to user ${notification.userId}`)
      
      // Check if user wants status change notifications
      if (!notification.preferences.status_change_alerts) {
        console.log('⏭️ User has disabled status change alerts, skipping notification')
        return true
      }

      // Generate notification content
      const template = this.generateStatusChangeTemplate(
        notification.receiptNumber,
        notification.oldStatus,
        notification.newStatus
      )

      const results = []

      // Send email notification
      if (notification.preferences.email_notifications) {
        const emailResult = await this.sendEmail(
          notification.userEmail,
          template.subject,
          template.emailBody
        )
        results.push(emailResult)
      }

      // Send SMS notification
      if (notification.preferences.sms_notifications && notification.userPhone) {
        const smsResult = await this.sendSMS(
          notification.userPhone,
          template.smsBody
        )
        results.push(smsResult)
      }

      // Log notification in database
      await this.logNotification({
        user_id: notification.userId,
        case_id: notification.caseId,
        notification_type: 'status_change',
        delivery_methods: [
          ...(notification.preferences.email_notifications ? ['email'] : []),
          ...(notification.preferences.sms_notifications && notification.userPhone ? ['sms'] : [])
        ],
        content: {
          subject: template.subject,
          old_status: notification.oldStatus,
          new_status: notification.newStatus,
          receipt_number: notification.receiptNumber
        },
        sent_at: new Date().toISOString()
      })

      return results.every(result => result)

    } catch (error) {
      console.error('❌ Error sending status change notification:', error)
      return false
    }
  }

  /**
   * Send weekly processing report to users
   */
  async sendWeeklyReports(): Promise<{ sent: number; failed: number }> {
    console.log('📊 Starting weekly report notifications...')
    
    try {
      // Get users who have opted in for weekly reports
      const { data: users, error } = await this.supabase
        .from('user_preferences')
        .select(`
          user_id,
          email_notifications,
          weekly_reports,
          users!inner(email, phone)
        `)
        .eq('weekly_reports', true)
        .eq('email_notifications', true)

      if (error) {
        throw new Error(`Failed to fetch users for weekly reports: ${error.message}`)
      }

      if (!users || users.length === 0) {
        console.log('📭 No users opted in for weekly reports')
        return { sent: 0, failed: 0 }
      }

      let sent = 0
      let failed = 0

      // Send weekly report to each user
      for (const user of users) {
        try {
          const reportContent = await this.generateWeeklyReport(user.user_id)
          const emailSent = await this.sendEmail(
            user.users.email,
            'Your Weekly Immigration Case Update',
            reportContent
          )

          if (emailSent) {
            sent++
          } else {
            failed++
          }

          // Rate limiting - delay between emails
          await this.delay(1000)

        } catch (error) {
          console.error(`Failed to send weekly report to user ${user.user_id}:`, error)
          failed++
        }
      }

      console.log(`✅ Weekly reports completed: ${sent} sent, ${failed} failed`)
      return { sent, failed }

    } catch (error) {
      console.error('💥 Error in weekly report system:', error)
      return { sent: 0, failed: 1 }
    }
  }

  /**
   * Send email using external service (Resend, SendGrid, etc.)
   */
  private async sendEmail(to: string, subject: string, body: string): Promise<boolean> {
    try {
      // For now, we'll use console logging as placeholder
      // In production, integrate with Resend, SendGrid, or similar service
      
      console.log('📧 Email would be sent:', {
        to,
        subject,
        preview: body.substring(0, 100) + '...'
      })

      // Example Resend integration:
      /*
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'notifications@h1btracker.com',
          to: [to],
          subject: subject,
          html: body
        })
      })

      return response.ok
      */

      // Simulate successful email sending
      return true

    } catch (error) {
      console.error('❌ Email sending error:', error)
      return false
    }
  }

  /**
   * Send SMS using Twilio or similar service
   */
  private async sendSMS(to: string, message: string): Promise<boolean> {
    try {
      // For now, we'll use console logging as placeholder
      console.log('📱 SMS would be sent:', {
        to,
        message: message.substring(0, 100) + '...'
      })

      // Example Twilio integration:
      /*
      const accountSid = process.env.TWILIO_ACCOUNT_SID
      const authToken = process.env.TWILIO_AUTH_TOKEN
      const client = require('twilio')(accountSid, authToken)

      const result = await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: to
      })

      return !!result.sid
      */

      // Simulate successful SMS sending
      return true

    } catch (error) {
      console.error('❌ SMS sending error:', error)
      return false
    }
  }

  /**
   * Generate email/SMS template for status changes
   */
  private generateStatusChangeTemplate(
    receiptNumber: string,
    oldStatus: string,
    newStatus: string
  ): NotificationTemplate {
    const isGoodNews = this.isPositiveStatusChange(oldStatus, newStatus)
    const emoji = isGoodNews ? '🎉' : '📋'
    
    const subject = `${emoji} Case ${receiptNumber} Status Update`
    
    const emailBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: ${isGoodNews ? '#10b981' : '#3b82f6'}; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">${emoji} Case Status Update</h1>
        </div>
        
        <div style="padding: 20px;">
          <p style="font-size: 16px; color: #374151;">
            Your immigration case <strong>${receiptNumber}</strong> has been updated:
          </p>
          
          <div style="background: #f3f4f6; border-left: 4px solid #3b82f6; padding: 15px; margin: 20px 0;">
            <p style="margin: 0; color: #6b7280;"><strong>Previous Status:</strong></p>
            <p style="margin: 5px 0; color: #374151;">${oldStatus}</p>
            
            <p style="margin: 15px 0 0 0; color: #6b7280;"><strong>New Status:</strong></p>
            <p style="margin: 5px 0; color: ${isGoodNews ? '#10b981' : '#374151'}; font-weight: bold;">${newStatus}</p>
          </div>
          
          ${this.getStatusAdvice(newStatus)}
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://h1btracker.com/dashboard" 
               style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View Dashboard
            </a>
          </div>
          
          <p style="font-size: 14px; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            You received this notification because you have status change alerts enabled. 
            <a href="https://h1btracker.com/settings">Update your notification preferences</a>
          </p>
        </div>
      </div>
    `

    const smsBody = `${emoji} H1BTracker Alert: Case ${receiptNumber} status changed from "${oldStatus}" to "${newStatus}". Check your dashboard: h1btracker.com/dashboard`

    return { subject, emailBody, smsBody }
  }

  /**
   * Generate weekly report content
   */
  private async generateWeeklyReport(userId: string): Promise<string> {
    // Get user's cases and recent activity
    const { data: cases } = await this.supabase
      .from('cases')
      .select('*')
      .eq('user_id', userId)

    const activeCases = cases?.filter(c => 
      !c.current_status?.toLowerCase().includes('approved') &&
      !c.current_status?.toLowerCase().includes('denied')
    ) || []

    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #3b82f6; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">📊 Weekly Immigration Report</h1>
        </div>
        
        <div style="padding: 20px;">
          <h2>Your Active Cases (${activeCases.length})</h2>
          
          ${activeCases.map(case_ => `
            <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px; margin: 10px 0;">
              <h3 style="margin: 0 0 10px 0; color: #374151;">${case_.receipt_number}</h3>
              <p style="margin: 5px 0; color: #6b7280;"><strong>Status:</strong> ${case_.current_status}</p>
              <p style="margin: 5px 0; color: #6b7280;"><strong>Form Type:</strong> ${case_.form_type || 'Unknown'}</p>
              <p style="margin: 5px 0; color: #6b7280;"><strong>Last Update:</strong> ${new Date(case_.last_update).toLocaleDateString()}</p>
            </div>
          `).join('')}
          
          <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3>💡 This Week's Tips</h3>
            <ul>
              <li>Check your case status regularly but not more than once per week</li>
              <li>Keep copies of all your immigration documents in a safe place</li>
              <li>Consider premium processing if you need faster results</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://h1btracker.com/dashboard" 
               style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              View Dashboard
            </a>
          </div>
        </div>
      </div>
    `
  }

  /**
   * Determine if status change is positive
   */
  private isPositiveStatusChange(oldStatus: string, newStatus: string): boolean {
    const positiveKeywords = ['approved', 'ready', 'produced', 'mailed']
    const negativeKeywords = ['denied', 'rejected', 'terminated']
    
    const newStatusLower = newStatus.toLowerCase()
    const oldStatusLower = oldStatus.toLowerCase()
    
    // Check if new status is positive
    const isNewPositive = positiveKeywords.some(keyword => newStatusLower.includes(keyword))
    const isOldNegative = negativeKeywords.some(keyword => oldStatusLower.includes(keyword))
    
    return isNewPositive && !isOldNegative
  }

  /**
   * Get contextual advice based on status
   */
  private getStatusAdvice(status: string): string {
    const statusLower = status.toLowerCase()
    
    if (statusLower.includes('approved')) {
      return `<div style="background: #d1fae5; border: 1px solid #10b981; padding: 15px; border-radius: 8px;">
        🎉 <strong>Congratulations!</strong> Your case has been approved. Keep monitoring for your approval notice or card production updates.
      </div>`
    } else if (statusLower.includes('rfe') || statusLower.includes('evidence')) {
      return `<div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 15px; border-radius: 8px;">
        ⚠️ <strong>Action Required:</strong> USCIS has requested additional evidence. Respond promptly within the given timeframe.
      </div>`
    } else if (statusLower.includes('denied')) {
      return `<div style="background: #fee2e2; border: 1px solid #ef4444; padding: 15px; border-radius: 8px;">
        ❌ <strong>Case Denied:</strong> Consider consulting with an immigration attorney about your options.
      </div>`
    } else {
      return `<div style="background: #e0f2fe; border: 1px solid #0284c7; padding: 15px; border-radius: 8px;">
        ℹ️ Your case is being processed. Continue monitoring for updates.
      </div>`
    }
  }

  /**
   * Log notification in database for tracking
   */
  private async logNotification(notificationData: any): Promise<void> {
    try {
      const { error } = await this.supabase
        .from('notification_logs')
        .insert(notificationData)

      if (error) {
        console.error('Failed to log notification:', error)
      }
    } catch (error) {
      console.error('Error logging notification:', error)
    }
  }

  /**
   * Utility function for delays
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

// Export singleton instance
const notificationService = new NotificationService()
export default notificationService