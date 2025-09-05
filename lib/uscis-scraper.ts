/**
 * USCIS Case Status Scraper
 * Handles fetching case status from USCIS website with reliability and rate limiting
 */

import { createClient } from '@supabase/supabase-js'

// USCIS Status Types
export interface USCISStatusResponse {
  success: boolean
  receiptNumber: string
  currentStatus: string
  statusDate: string
  description: string
  formType?: string
  serviceCenter?: string
  error?: string
  lastChecked: string
}

export interface CaseStatusHistory {
  status: string
  statusDate: string
  description: string
  source: 'USCIS' | 'MANUAL'
}

// Service Center mapping
const SERVICE_CENTERS: { [key: string]: string } = {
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

export class USCISScraper {
  private static instance: USCISScraper
  private rateLimitDelay = 2000 // 2 seconds between requests
  private lastRequestTime = 0
  private maxRetries = 3

  private constructor() {}

  public static getInstance(): USCISScraper {
    if (!USCISScraper.instance) {
      USCISScraper.instance = new USCISScraper()
    }
    return USCISScraper.instance
  }

  /**
   * Check case status from USCIS website
   */
  async checkCaseStatus(receiptNumber: string): Promise<USCISStatusResponse> {
    try {
      // Validate receipt number format
      if (!this.isValidReceiptNumber(receiptNumber)) {
        return {
          success: false,
          receiptNumber,
          currentStatus: '',
          statusDate: '',
          description: '',
          error: 'Invalid receipt number format',
          lastChecked: new Date().toISOString()
        }
      }

      // Rate limiting
      await this.enforceRateLimit()

      // Try multiple methods with fallbacks
      let result = await this.scrapeUSCISWebsite(receiptNumber)
      
      if (!result.success && this.maxRetries > 1) {
        // Retry with exponential backoff
        for (let retry = 1; retry < this.maxRetries; retry++) {
          await this.delay(retry * 1000)
          result = await this.scrapeUSCISWebsite(receiptNumber)
          if (result.success) break
        }
      }

      return {
        ...result,
        lastChecked: new Date().toISOString()
      }

    } catch (error) {
      console.error('USCIS scraping error:', error)
      return {
        success: false,
        receiptNumber,
        currentStatus: '',
        statusDate: '',
        description: '',
        error: 'Failed to fetch status from USCIS',
        lastChecked: new Date().toISOString()
      }
    }
  }

  /**
   * Scrape USCIS website for case status
   */
  private async scrapeUSCISWebsite(receiptNumber: string): Promise<USCISStatusResponse> {
    try {
      // First, get the initial page to establish a session
      const initialUrl = 'https://egov.uscis.gov/casestatus/landing.do'
      
      const sessionResponse = await fetch(initialUrl, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"macOS"',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1'
        }
      })

      // Extract cookies from the session
      const cookies = sessionResponse.headers.get('set-cookie') || ''
      
      // Wait a bit to simulate human behavior
      await this.delay(1000 + Math.random() * 2000) // 1-3 seconds

      // Now submit the form with session cookies
      const url = 'https://egov.uscis.gov/casestatus/mycasestatus.do'
      
      const formData = new URLSearchParams()
      formData.append('appReceiptNum', receiptNumber)
      formData.append('caseStatusSearchBtn', 'CHECK STATUS')

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          'Cookie': cookies,
          'Origin': 'https://egov.uscis.gov',
          'Referer': 'https://egov.uscis.gov/casestatus/landing.do',
          'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"macOS"',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'same-origin',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1'
        },
        body: formData
      })

      if (!response.ok) {
        console.error(`USCIS returned ${response.status}: ${response.statusText}`)
        if (response.status === 403) {
          throw new Error('USCIS blocked our request. This may be due to rate limiting or anti-bot measures.')
        }
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const html = await response.text()
      return this.parseUSCISResponse(html, receiptNumber)

    } catch (error) {
      console.error('USCIS website scraping failed:', error)
      return {
        success: false,
        receiptNumber,
        currentStatus: '',
        statusDate: '',
        description: '',
        error: 'Failed to connect to USCIS website'
      }
    }
  }

  /**
   * Parse USCIS HTML response to extract case status
   */
  private parseUSCISResponse(html: string, receiptNumber: string): USCISStatusResponse {
    try {
      // Remove extra whitespace and normalize
      const cleanHtml = html.replace(/\s+/g, ' ').trim()

      // Look for status indicators
      const statusPatterns = [
        // Main status pattern
        /<h1[^>]*>(.*?)<\/h1>/i,
        // Alternative patterns
        /<div[^>]*class="[^"]*current-status[^"]*"[^>]*>(.*?)<\/div>/i,
        /<span[^>]*class="[^"]*status[^"]*"[^>]*>(.*?)<\/span>/i,
      ]

      // Look for description patterns
      const descriptionPatterns = [
        /<p[^>]*class="[^"]*description[^"]*"[^>]*>(.*?)<\/p>/i,
        /<div[^>]*class="[^"]*appointment-desc[^"]*"[^>]*>(.*?)<\/div>/i,
        /<p[^>]*>(.*?(?:was|has been|is|received|mailed|approved|denied).*?)<\/p>/i,
      ]

      // Extract status
      let currentStatus = ''
      for (const pattern of statusPatterns) {
        const match = cleanHtml.match(pattern)
        if (match && match[1]) {
          currentStatus = this.cleanText(match[1])
          break
        }
      }

      // Extract description
      let description = ''
      for (const pattern of descriptionPatterns) {
        const match = cleanHtml.match(pattern)
        if (match && match[1]) {
          description = this.cleanText(match[1])
          break
        }
      }

      // Check for common error messages
      if (cleanHtml.includes('not be found') || cleanHtml.includes('invalid receipt number')) {
        return {
          success: false,
          receiptNumber,
          currentStatus: '',
          statusDate: '',
          description: '',
          error: 'Receipt number not found in USCIS system'
        }
      }

      // If we found valid status info
      if (currentStatus && currentStatus.length > 0) {
        // Extract date if possible
        const dateMatch = cleanHtml.match(/(?:on|as of)\s*([A-Za-z]+\s+\d{1,2},?\s+\d{4})/i)
        const statusDate = dateMatch ? this.parseDate(dateMatch[1]) : new Date().toISOString().split('T')[0]

        // Determine service center and form type
        const serviceCenter = this.getServiceCenter(receiptNumber)
        const formType = this.inferFormType(currentStatus, description)

        return {
          success: true,
          receiptNumber,
          currentStatus: this.normalizeStatus(currentStatus),
          statusDate,
          description: description || currentStatus,
          serviceCenter,
          formType
        }
      }

      return {
        success: false,
        receiptNumber,
        currentStatus: '',
        statusDate: '',
        description: '',
        error: 'Could not parse status from USCIS response'
      }

    } catch (error) {
      console.error('Failed to parse USCIS response:', error)
      return {
        success: false,
        receiptNumber,
        currentStatus: '',
        statusDate: '',
        description: '',
        error: 'Failed to parse USCIS response'
      }
    }
  }

  /**
   * Validate receipt number format
   */
  private isValidReceiptNumber(receiptNumber: string): boolean {
    const pattern = /^[A-Z]{3}\d{10}$/
    return pattern.test(receiptNumber)
  }

  /**
   * Clean extracted text
   */
  private cleanText(text: string): string {
    return text
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim()
  }

  /**
   * Parse date string to ISO format
   */
  private parseDate(dateStr: string): string {
    try {
      const date = new Date(dateStr)
      if (isNaN(date.getTime())) {
        return new Date().toISOString().split('T')[0]
      }
      return date.toISOString().split('T')[0]
    } catch {
      return new Date().toISOString().split('T')[0]
    }
  }

  /**
   * Get service center from receipt number
   */
  private getServiceCenter(receiptNumber: string): string {
    const prefix = receiptNumber.substring(0, 3)
    return SERVICE_CENTERS[prefix] || 'Unknown Service Center'
  }

  /**
   * Infer form type from status and description
   */
  private inferFormType(status: string, description: string): string {
    const combined = (status + ' ' + description).toLowerCase()
    
    if (combined.includes('i-129') || combined.includes('h-1b') || combined.includes('l-1')) {
      return 'I-129'
    }
    if (combined.includes('i-140')) {
      return 'I-140'
    }
    if (combined.includes('i-485') || combined.includes('green card') || combined.includes('permanent resident')) {
      return 'I-485'
    }
    
    return 'Unknown'
  }

  /**
   * Normalize status to consistent format
   */
  private normalizeStatus(status: string): string {
    const normalized = status.toLowerCase().trim()
    
    // Map common variations to standard statuses
    const statusMap: { [key: string]: string } = {
      'case was received': 'Case Was Received',
      'initial review': 'Initial Review',
      'response to uscis request for evidence was received': 'Response To USCIS Request For Evidence Was Received',
      'request for additional evidence was sent': 'Request For Additional Evidence Was Sent',
      'case is ready to be scheduled for an interview': 'Ready To Be Scheduled For An Interview',
      'interview was scheduled': 'Interview Was Scheduled',
      'case was approved': 'Case Was Approved',
      'approval notice was mailed': 'Approval Notice Was Mailed',
      'case was denied': 'Case Was Denied',
      'denial notice was mailed': 'Denial Notice Was Mailed',
      'case was transferred': 'Case Was Transferred',
      'case is being actively reviewed': 'Case Is Being Actively Reviewed'
    }

    return statusMap[normalized] || status
  }

  /**
   * Rate limiting
   */
  private async enforceRateLimit(): Promise<void> {
    const now = Date.now()
    const timeSinceLastRequest = now - this.lastRequestTime
    
    if (timeSinceLastRequest < this.rateLimitDelay) {
      const waitTime = this.rateLimitDelay - timeSinceLastRequest
      await this.delay(waitTime)
    }
    
    this.lastRequestTime = Date.now()
  }

  /**
   * Delay helper
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /**
   * Update case in database with new status
   */
  async updateCaseStatus(caseId: string, statusResponse: USCISStatusResponse): Promise<boolean> {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      )

      // Update case with latest status
      const { error: updateError } = await supabase
        .from('cases')
        .update({
          current_status: statusResponse.currentStatus,
          last_checked_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', caseId)

      if (updateError) {
        console.error('Failed to update case status:', updateError)
        return false
      }

      // Add to case history if status changed
      if (statusResponse.success && statusResponse.currentStatus) {
        const { error: historyError } = await supabase
          .from('case_history')
          .insert({
            case_id: caseId,
            status: statusResponse.currentStatus,
            status_date: statusResponse.statusDate,
            description: statusResponse.description,
            source: 'USCIS',
            is_verified: true
          })

        if (historyError) {
          console.error('Failed to add case history:', historyError)
          // Don't return false here, case update succeeded
        }
      }

      return true

    } catch (error) {
      console.error('Database update failed:', error)
      return false
    }
  }
}

export default USCISScraper.getInstance()