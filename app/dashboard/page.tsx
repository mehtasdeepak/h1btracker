"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Bell,
  Plus,
  BarChart3,
  CheckCircle,
  FileText,
  Crown,
  User,
  LogOut,
  Home,
  Activity,
  MapPin,
  ChevronRight,
  Zap,
  RefreshCw,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { FeatureGate } from "@/components/feature-gate"
import { getMaxCases, canAccessFeature, canAddCase, getEffectivePlan } from "@/lib/subscription"
import { useToast, ToastContainer } from "@/components/toast-notification"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const plan = searchParams.get("plan") || "free" // Default to free plan
  const isNew = searchParams.get("new") === "true"

  const [showWelcome, setShowWelcome] = useState(isNew)
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedCase, setSelectedCase] = useState<string | null>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const [showAddCaseModal, setShowAddCaseModal] = useState(false)
  const [newCaseForm, setNewCaseForm] = useState({
    formType: "I-129",
    receiptNumber: "",
    filingDate: "",
    nickname: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  
  // Status checking state
  const [statusChecking, setStatusChecking] = useState<{ [key: string]: boolean }>({})
  const [lastStatusCheck, setLastStatusCheck] = useState<{ [key: string]: string }>({})
  
  // Toast notifications
  const { toasts, addToast, removeToast, updateToast } = useToast()

  // Real case data from API
  const [cases, setCases] = useState<any[]>([])
  const [isLoadingCases, setIsLoadingCases] = useState(true)
  const [currentCase, setCurrentCase] = useState<any>(null)
  
  // User profile data 
  const [userProfile, setUserProfile] = useState<any>(null)
  const [isLoadingProfile, setIsLoadingProfile] = useState(true)
  const [showProfileModal, setShowProfileModal] = useState(false)

  // Load user data on component mount
  useEffect(() => {
    const loadUserData = async () => {
      try {
        // Load cases and profile in parallel
        const [casesResponse, profileResponse] = await Promise.all([
          fetch('/api/cases'),
          fetch('/api/profile')
        ])

        // Handle cases
        if (casesResponse.ok) {
          const casesData = await casesResponse.json()
          setCases(casesData.cases || [])
          if (casesData.cases && casesData.cases.length > 0) {
            setCurrentCase(casesData.cases[0]) // Use first case as current
          }
        } else {
          console.error('Failed to load cases')
        }

        // Handle profile
        if (profileResponse.ok) {
          const profileData = await profileResponse.json()
          setUserProfile(profileData.profile)
        } else {
          console.error('Failed to load profile')
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setIsLoadingCases(false)
        setIsLoadingProfile(false)
      }
    }

    loadUserData()
  }, [])

  // Get case data from current case or use fallback mock data
  const caseData = currentCase ? {
    currentStatus: currentCase.current_status || "Case Was Received",
    lastUpdate: currentCase.case_history?.[0]?.status_date || new Date().toISOString().split('T')[0],
    estimatedApproval: getEstimatedApproval(currentCase),
    queuePosition: currentCase.predictions?.[0]?.queue_position || 2847,
    totalInQueue: currentCase.predictions?.[0]?.total_queue_size || 15420,
    approvalOdds: currentCase.predictions?.[0]?.probability_percentage || getApprovalOddsForCase(currentCase),
    rfeOdds: getRfeOddsForCase(currentCase),
    daysWaiting: Math.floor((Date.now() - new Date(currentCase.created_at).getTime()) / (1000 * 60 * 60 * 24)),
    averageWaitTime: getAverageWaitTimeForCase(currentCase),
    serviceCenter: getServiceCenterName(currentCase.service_center),
    filingDate: currentCase.filed_date || currentCase.created_at?.split('T')[0],
    isApproved: isApprovedStatus(currentCase.current_status),
    progressPercentage: calculateProgressPercentage(currentCase)
  } : {
    // Fallback mock data when no cases exist
    currentStatus: "No Cases",
    lastUpdate: "N/A",
    estimatedApproval: "N/A",
    queuePosition: 0,
    totalInQueue: 0,
    approvalOdds: 0,
    rfeOdds: 0,
    daysWaiting: 0,
    averageWaitTime: 0,
    serviceCenter: "N/A",
    filingDate: "N/A",
  }

  // Helper function to get service center full name 
  function getServiceCenterName(code: string) {
    const serviceCenters: { [key: string]: string } = {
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
    return serviceCenters[code] || 'Unknown Service Center'
  }

  // Helper function to check if case is approved
  function isApprovedStatus(status: string): boolean {
    if (!status) return false
    const approvedStatuses = [
      'case was approved',
      'approval notice was mailed',
      'card was mailed',
      'document was mailed',
      'case approved'
    ]
    return approvedStatuses.some(approved => 
      status.toLowerCase().includes(approved)
    )
  }

  // Calculate progress percentage based on case status and timing
  function calculateProgressPercentage(case_: any): number {
    if (!case_) return 0
    
    const status = case_.current_status?.toLowerCase() || ''
    
    // If approved, return 100%
    if (isApprovedStatus(status)) {
      return 100
    }
    
    // If denied, return 100% (complete, but not successful)
    if (status.includes('denied') || status.includes('rejection')) {
      return 100
    }
    
    // Calculate based on typical processing stages
    if (status.includes('received')) {
      return 10
    }
    if (status.includes('initial review') || status.includes('actively reviewed')) {
      return 25
    }
    if (status.includes('rfe') || status.includes('evidence')) {
      return 50
    }
    if (status.includes('interview') || status.includes('ready')) {
      return 75
    }
    if (status.includes('decision') || status.includes('processing')) {
      return 85
    }
    
    // Fallback: calculate based on time elapsed vs average processing time
    const daysWaiting = Math.floor((Date.now() - new Date(case_.created_at).getTime()) / (1000 * 60 * 60 * 24))
    const averageTime = getAverageWaitTimeForCase(case_)
    const timeProgress = Math.min((daysWaiting / averageTime) * 100, 95) // Cap at 95% unless approved
    
    return Math.max(timeProgress, 10) // Minimum 10% progress
  }

  // Get estimated approval timeframe
  function getEstimatedApproval(case_: any): string {
    if (!case_) return 'N/A'
    
    if (isApprovedStatus(case_.current_status)) {
      return 'Approved'
    }
    
    // Calculate estimated approval based on form type and service center
    const avgTime = getAverageWaitTimeForCase(case_)
    const daysWaiting = Math.floor((Date.now() - new Date(case_.created_at).getTime()) / (1000 * 60 * 60 * 24))
    const remainingDays = Math.max(avgTime - daysWaiting, 0)
    
    if (remainingDays === 0) {
      return 'Any day now'
    }
    
    const estimatedDate = new Date()
    estimatedDate.setDate(estimatedDate.getDate() + remainingDays)
    
    // Create a range (±30 days)
    const earlyDate = new Date(estimatedDate)
    earlyDate.setDate(earlyDate.getDate() - 30)
    const lateDate = new Date(estimatedDate)
    lateDate.setDate(lateDate.getDate() + 30)
    
    const formatMonth = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    
    return `${formatMonth(earlyDate)} - ${formatMonth(lateDate)}`
  }

  // Get approval odds based on case type and service center
  function getApprovalOddsForCase(case_: any): number {
    if (!case_) return 87
    
    const formType = case_.form_type
    const serviceCenter = case_.service_center
    
    // Return realistic approval odds based on form type
    if (formType === 'I-140') {
      if (serviceCenter === 'IOE') return 94
      return 92 // I-140s generally have high approval rates
    }
    if (formType === 'I-129') {
      return 84 // H1B approval rates
    }
    if (formType === 'I-485') {
      return 90 // Green card applications
    }
    
    return 87 // Default
  }

  // Get RFE odds based on case type
  function getRfeOddsForCase(case_: any): number {
    if (!case_) return 23
    
    const formType = case_.form_type
    
    if (formType === 'I-140') {
      return 18 // Lower RFE rate for I-140s
    }
    if (formType === 'I-129') {
      return 21 // H1B RFE rates
    }
    if (formType === 'I-485') {
      return 18 // Green card application RFE rates
    }
    
    return 23 // Default
  }

  // Get average wait time based on case type and service center
  function getAverageWaitTimeForCase(case_: any): number {
    if (!case_) return 285
    
    const formType = case_.form_type
    const serviceCenter = case_.service_center
    
    // Return realistic processing times
    if (formType === 'I-140') {
      if (serviceCenter === 'IOE') return 115
      if (serviceCenter === 'MSC') return 120
      if (serviceCenter === 'TSC') return 110
      return 125
    }
    if (formType === 'I-129') {
      if (serviceCenter === 'EAC') return 165
      if (serviceCenter === 'MSC') return 180
      if (serviceCenter === 'WAC') return 195
      if (serviceCenter === 'TSC') return 175
      return 180
    }
    if (formType === 'I-485') {
      if (serviceCenter === 'NBC') return 220
      if (serviceCenter === 'MSC') return 240
      return 230
    }
    
    return 285 // Default
  }

  // Get status history from current case or use fallback
  const statusHistory = currentCase?.case_history ? 
    currentCase.case_history
      .sort((a: any, b: any) => new Date(b.status_date).getTime() - new Date(a.status_date).getTime())
      .map((history: any, index: number) => ({
        date: history.status_date,
        status: history.status,
        description: history.description || `Status updated to: ${history.status}`,
        isActive: index === 0, // Most recent is active
      })) : [
    {
      date: new Date().toISOString().split('T')[0],
      status: "No Status Updates",
      description: "Add a case to see status updates",
      isActive: true,
    }
  ]

  const neighborCases = [
    {
      receipt: "EAC239001****",
      status: "Approved",
      days: 267,
      form: "I-129",
      date: "2024-01-10",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239001****",
      status: "RFE Sent",
      days: 156,
      form: "I-129",
      date: "2024-01-12",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239001****",
      status: "Approved",
      days: 298,
      form: "I-129",
      date: "2024-01-14",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239001****",
      status: "Case Review",
      days: 189,
      form: "I-129",
      date: "2024-01-15",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239002****",
      status: "Approved",
      days: 234,
      form: "I-129",
      date: "2024-01-13",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239003****",
      status: "Denied",
      days: 312,
      form: "I-129",
      date: "2024-01-11",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239004****",
      status: "RFE Response Received",
      days: 178,
      form: "I-129",
      date: "2024-01-09",
      serviceCenter: "Vermont",
    },
    {
      receipt: "EAC239005****",
      status: "Approved",
      days: 289,
      form: "I-129",
      date: "2024-01-08",
      serviceCenter: "Vermont",
    },
  ]

  const neighborStats = {
    total: 15420,
    approved: 8234, // 53.4%
    pending: 4821, // 31.3%
    rfe: 1876, // 12.2%
    denied: 489, // 3.1%
  }

  const [neighborFilter, setNeighborFilter] = useState("all")
  const [showNeighborFeed, setShowNeighborFeed] = useState(true)

  // Logout function
  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      })
      
      if (response.ok) {
        // Redirect to home page after logout
        window.location.href = '/'
      } else {
        console.error('Logout failed')
      }
    } catch (error) {
      console.error('Error during logout:', error)
      // Fallback: redirect anyway
      window.location.href = '/'
    }
  }

  const handleAddCase = () => {
    setShowAddCaseModal(true)
    setNewCaseForm({
      formType: "I-129",
      receiptNumber: "",
      filingDate: "",
      nickname: "",
    })
    setFormErrors({})
  }

  const handleFormChange = (field: string, value: string) => {
    setNewCaseForm((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }))
    }

    // Auto-detect service center for receipt number
    if (field === "receiptNumber") {
      const upperValue = value.toUpperCase()
      setNewCaseForm((prev) => ({ ...prev, [field]: upperValue }))
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}

    if (!newCaseForm.receiptNumber.trim()) {
      errors.receiptNumber = "Receipt number is required"
    } else if (!/^[A-Z]{3}\d{10}$/.test(newCaseForm.receiptNumber)) {
      errors.receiptNumber = "Invalid receipt number format (e.g., EAC2390012345)"
    }

    return errors
  }

  const handleSubmitCase = async () => {
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In real app, this would make an API call to add the case
    console.log("Adding new case:", newCaseForm)

    setIsSubmitting(false)
    setShowAddCaseModal(false)

    // Show success message or update cases list
    // For now, just close the modal
  }

  const getServiceCenter = (receiptNumber: string) => {
    const prefix = receiptNumber.substring(0, 3).toUpperCase()
    const centers: { [key: string]: string } = {
      EAC: "Vermont Service Center",
      WAC: "California Service Center", 
      MSC: "National Benefits Center",
      NBC: "National Benefits Center",
      TSC: "Texas Service Center",
      VSC: "Vermont Service Center",
      CSC: "California Service Center",
      NSC: "Nebraska Service Center",
      PSC: "Potomac Service Center",
      YSC: "Potomac Service Center",
      IOE: "USCIS Electronic Immigration System",
      LIN: "Nebraska Service Center",
      SRC: "Texas Service Center",
    }
    return centers[prefix] || ""
  }

  const handleManageSubscription = async () => {
    try {
      const response = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      const { url, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      // Redirect to Stripe Customer Portal
      window.location.href = url
    } catch (error) {
      console.error('Error opening customer portal:', error)
      alert('Failed to open subscription management. Please try again.')
    }
  }

  const handleCheckStatus = async (caseId: string) => {
    let loadingToastId: string | null = null
    
    try {
      // Set loading state and show loading toast
      setStatusChecking(prev => ({ ...prev, [caseId]: true }))
      loadingToastId = addToast({
        type: 'loading',
        title: 'Checking Status',
        message: 'Fetching the latest case status from USCIS...'
      })

      const response = await fetch(`/api/cases/${caseId}/check-status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      const result = await response.json()

      // Remove loading toast
      if (loadingToastId) {
        removeToast(loadingToastId)
      }

      if (!response.ok) {
        if (response.status === 429) {
          addToast({
            type: 'error',
            title: 'Rate Limited',
            message: result.error || 'Please wait before checking again.',
            duration: 8000
          })
        } else {
          addToast({
            type: 'error',
            title: 'Check Failed',
            message: result.error || 'Failed to check case status. Please try again.',
            duration: 6000
          })
        }
        return
      }

      // Update last check time
      setLastStatusCheck(prev => ({ ...prev, [caseId]: result.lastChecked }))

      // Show success message based on whether status changed
      if (result.statusChanged) {
        addToast({
          type: 'success',
          title: 'Status Updated! 🎉',
          message: `Your case status changed to: "${result.currentStatus}". The dashboard will refresh automatically.`,
          duration: 8000
        })
        
        // Refresh the page after a short delay to show updated data
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      } else {
        addToast({
          type: 'info',
          title: 'Status Checked',
          message: 'Your case status is up to date. No changes detected since the last check.',
          duration: 6000
        })
      }

    } catch (error) {
      console.error('Error checking status:', error)
      
      // Remove loading toast if it exists
      if (loadingToastId) {
        removeToast(loadingToastId)
      }
      
      addToast({
        type: 'error',
        title: 'Network Error',
        message: 'Failed to connect to the server. Please check your internet connection and try again.',
        duration: 6000
      })
    } finally {
      // Clear loading state
      setStatusChecking(prev => ({ ...prev, [caseId]: false }))
    }
  }

  return (
    <>
      <ToastContainer toasts={toasts} />
      <div className="min-h-screen bg-[#FDFCF7] flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 bg-gray-50/50">
          <Link href="/" className="flex items-center space-x-2">
            <Activity className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">H1BTracker</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === "overview" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Home className="h-5 w-5" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("cases")}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === "cases" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <FileText className="h-5 w-5" />
            <span>My Cases</span>
            <Badge variant="secondary" className="ml-auto">
              {cases.length}
            </Badge>
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === "analytics" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <BarChart3 className="h-5 w-5" />
            <span>Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab("community")}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === "community" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>Community</span>
          </button>

          <button
            onClick={() => setActiveTab("alerts")}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              activeTab === "alerts" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Bell className="h-5 w-5" />
            <span>Alerts</span>
          </button>
        </nav>

        {/* User Profile Section */}
        <div className="p-6 border-t border-gray-200 space-y-4 sticky bottom-0 bg-white">
          {/* Plan Info - More Professional */}
          {!isLoadingProfile && userProfile && (
            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getEffectivePlan(userProfile) === 'pro' || getEffectivePlan(userProfile) === 'trial' ? (
                      <Crown className="h-4 w-4 text-purple-600" />
                    ) : (
                      <Zap className="h-4 w-4 text-blue-600" />
                    )}
                    <span className="text-sm font-semibold text-gray-900">
                      {getEffectivePlan(userProfile) === 'pro' ? 'Pro Plan' : 
                       getEffectivePlan(userProfile) === 'trial' ? 'Pro Trial' : 'Basic Plan'}
                    </span>
                  </div>
                  {getEffectivePlan(userProfile) === 'trial' && (
                    <Badge variant="outline" className="text-xs text-purple-600 border-purple-300">
                      Trial
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                  <span>Cases</span>
                  <span className="font-medium">
                    {cases.length}/{getMaxCases(getEffectivePlan(userProfile))}
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-1.5 mb-3">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      getEffectivePlan(userProfile) === 'basic' ? 'bg-blue-500' : 'bg-purple-500'
                    }`}
                    style={{ 
                      width: `${Math.min((cases.length / getMaxCases(getEffectivePlan(userProfile))) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                
                {getEffectivePlan(userProfile) === 'basic' && (
                  <Link href="/pricing">
                    <Button size="sm" variant="outline" className="w-full text-purple-600 border-purple-300 hover:bg-purple-50">
                      <Crown className="h-3 w-3 mr-2" />
                      Upgrade to Pro
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder.svg" alt={userProfile?.full_name || 'User'} />
                <AvatarFallback className="bg-orange-500 text-white font-semibold">
                  {isLoadingProfile || !userProfile?.full_name
                    ? 'U'
                    : userProfile.full_name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {isLoadingProfile ? 'Loading...' : (userProfile?.full_name || userProfile?.email || 'User')}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {isLoadingProfile ? 'Loading...' : (userProfile?.subscription_plan === 'pro' ? 'Pro Plan' : 'Basic Plan')}
                </p>
              </div>
              <ChevronRight
                className={`h-4 w-4 text-gray-400 transition-transform ${showUserMenu ? "rotate-90" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-3 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900">My Account</h3>
                </div>
                <div className="py-2">
                  <button 
                    onClick={() => {
                      setShowProfileModal(true)
                      setShowUserMenu(false)
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span>Profile</span>
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 text-lg">Track your immigration case progress</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex flex-col items-end">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleAddCase}
                  disabled={!canAddCase(getEffectivePlan(userProfile), cases.length)}
                  className={!canAddCase(getEffectivePlan(userProfile), cases.length) ? "opacity-50 cursor-not-allowed" : ""}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Case
                </Button>
                {!isLoadingProfile && userProfile && (
                  <p className="text-xs text-gray-500 mt-1">
                    {cases.length} of {getMaxCases(getEffectivePlan(userProfile))} cases used
                    {getEffectivePlan(userProfile) === 'basic' && (
                      <span className="text-purple-600 hover:text-purple-800 ml-1 cursor-pointer" onClick={() => window.location.href = '/pricing'}>
                        • Upgrade
                      </span>
                    )}
                  </p>
                )}
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-auto bg-gray-50/30">
          {/* Welcome Message */}
          {showWelcome && (
            <Card className="mb-8 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-green-900">Welcome to H1BTracker!</h3>
                      <p className="text-green-800 mt-1">
                        Your case {currentCase?.receipt_number || 'case'} is now being tracked. We'll notify you of any updates.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowWelcome(false)}
                    className="text-green-700 hover:text-green-900"
                  >
                    ×
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Subtle Upgrade Prompt for Basic Users */}
          {!isLoadingProfile && getEffectivePlan(userProfile) === 'basic' && (
            <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border border-purple-200 rounded-xl p-4 mb-8 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg">
                    <Crown className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Unlock Pro Features
                    </p>
                    <p className="text-xs text-gray-600">
                      Track 5 cases, AI predictions, queue analysis & more
                    </p>
                  </div>
                </div>
                <Link href="/pricing">
                  <Button size="sm" className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 text-xs px-4 py-2 shadow-sm">
                    Upgrade
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Case Overview Cards */}
              <div className="grid lg:grid-cols-4 gap-8">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-600 rounded-lg">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-blue-900">Current Status</p>
                        <p className="text-lg font-bold text-blue-900">{caseData.currentStatus}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-600 rounded-lg">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-900">Days Waiting</p>
                        <p className="text-lg font-bold text-green-900">{caseData.daysWaiting} days</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <FeatureGate 
                  feature="Advanced AI predictions"
                  userPlan={userProfile?.subscription_status || null}
                  showUpgrade={false}
                  fallback={
                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-gray-400 rounded-lg">
                            <Crown className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700">Approval Odds</p>
                            <p className="text-lg font-bold text-gray-700">Pro Only</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  }
                >
                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-purple-600 rounded-lg">
                          <TrendingUp className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-purple-900">Approval Odds</p>
                          <p className="text-lg font-bold text-purple-900">{caseData.approvalOdds}%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </FeatureGate>

                <FeatureGate 
                  feature="Queue position analysis"
                  userPlan={userProfile?.subscription_status || null}
                  showUpgrade={false}
                  fallback={
                    <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-gray-400 rounded-lg">
                            <Crown className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700">Queue Position</p>
                            <p className="text-lg font-bold text-gray-700">Pro Only</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  }
                >
                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-orange-600 rounded-lg">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-orange-900">Queue Position</p>
                          <p className="text-lg font-bold text-orange-900">#{caseData.queuePosition.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </FeatureGate>
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Priority Information */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Processing Timeline - MOVED UP FOR PRIORITY */}
                  <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5" />
                        <span>Processing Timeline</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-8">
                        {/* Progress Bar */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                            <span className="text-sm text-gray-600">
                              {Math.round(caseData.progressPercentage)}%
                            </span>
                          </div>
                          <Progress value={caseData.progressPercentage} className="h-3" />
                          <div className="flex items-center justify-center">
                            {caseData.isApproved ? (
                              <div className="flex items-center space-x-2 text-green-600">
                                <CheckCircle className="h-4 w-4" />
                                <span className="text-sm font-medium">Case Approved!</span>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-500">
                                {Math.round((caseData.daysWaiting / caseData.averageWaitTime) * 100)}% of average processing time elapsed
                              </span>
                            )}
                          </div>
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Filed</span>
                            <span>{caseData.isApproved ? 'Approved' : 'Current'}</span>
                            <span>{caseData.isApproved ? 'Complete' : 'Expected Approval'}</span>
                          </div>
                        </div>

                        {/* Timeline Chart */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-100">
                          {caseData.isApproved ? (
                            <div>
                              <h4 className="text-sm font-semibold text-green-900 mb-4 flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Case Approved Timeline
                              </h4>
                              <div className="space-y-2">
                                <div className="flex space-x-1">
                                  <div className="flex-1 bg-green-500 h-6 rounded flex items-center justify-center">
                                    <span className="text-xs font-medium text-white">Approved in {caseData.daysWaiting} days</span>
                                  </div>
                                </div>
                                <div className="text-center text-xs text-green-700 mt-2">
                                  ✅ Processing completed successfully
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 mb-4">Estimated Approval Window</h4>
                              <div className="space-y-2">
                                <div className="flex justify-between text-xs text-gray-600">
                                  <span>{caseData.estimatedApproval.split(' - ')[0] || 'Soon'}</span>
                                  <span>{caseData.estimatedApproval.split(' - ')[1] || 'Later'}</span>
                                </div>
                                <div className="flex space-x-1">
                                  <div className="flex-1 bg-blue-200 h-6 rounded-l flex items-center justify-center">
                                    <span className="text-xs font-medium text-blue-800">25%</span>
                                  </div>
                                  <div className="flex-1 bg-blue-400 h-6 flex items-center justify-center">
                                    <span className="text-xs font-medium text-white">35%</span>
                                  </div>
                                  <div className="flex-1 bg-blue-500 h-6 flex items-center justify-center">
                                    <span className="text-xs font-medium text-white">30%</span>
                                  </div>
                                  <div className="flex-1 bg-blue-300 h-6 rounded-r flex items-center justify-center">
                                    <span className="text-xs font-medium text-blue-800">10%</span>
                                  </div>
                                </div>
                                <div className="flex justify-between text-xs text-gray-600">
                                  <span>Likely</span>
                                  <span>Most Likely</span>
                                  <span>Possible</span>
                                  <span>Less Likely</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Your Odds - MOVED FROM RIGHT COLUMN FOR PRIORITY */}
                  <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-lg">
                        <TrendingUp className="h-5 w-5" />
                        <span>Your Odds</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {caseData.isApproved ? (
                        <div className="text-center py-8">
                          <div className="relative w-24 h-24 mx-auto mb-4">
                            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="3"
                              />
                              <path
                                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="3"
                                strokeDasharray="100, 100"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                          </div>
                          <div className="text-3xl font-bold text-green-600 mb-2">APPROVED</div>
                          <div className="text-lg text-gray-900 mb-1">Congratulations!</div>
                          <div className="text-sm text-gray-600">Your case was successfully approved</div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-6">
                        {/* Approved */}
                        <div className="text-center space-y-4">
                          <div className="relative w-16 h-16 mx-auto">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="3"
                              />
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="3"
                                strokeDasharray={`${caseData.approvalOdds}, 100`}
                              />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-green-600">{caseData.approvalOdds}%</div>
                            <div className="text-sm text-gray-600">Approved</div>
                          </div>
                        </div>

                        {/* RFE */}
                        <div className="text-center space-y-4">
                          <div className="relative w-16 h-16 mx-auto">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="3"
                              />
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#f59e0b"
                                strokeWidth="3"
                                strokeDasharray={`${caseData.rfeOdds}, 100`}
                              />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-orange-600">{caseData.rfeOdds}%</div>
                            <div className="text-sm text-gray-600">RFE</div>
                          </div>
                        </div>

                        {/* Denied */}
                        <div className="text-center space-y-4">
                          <div className="relative w-16 h-16 mx-auto">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#e5e7eb"
                                strokeWidth="3"
                              />
                              <path
                                d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="#ef4444"
                                strokeWidth="3"
                                strokeDasharray={`${100 - caseData.approvalOdds - caseData.rfeOdds}, 100`}
                              />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-red-600">
                              {100 - caseData.approvalOdds - caseData.rfeOdds}%
                            </div>
                            <div className="text-sm text-gray-600">Denied</div>
                          </div>
                        </div>
                        </div>
                      )}

                      {plan === "basic" && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                          <div className="flex items-start space-x-2">
                            <Crown className="h-4 w-4 text-yellow-600 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-yellow-800">Upgrade for More Insights</p>
                              <p className="text-xs text-yellow-700 mt-1">
                                Get detailed probability breakdowns and trend analysis with Pro
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Neighboring Case Feed - KEEP CURRENT POSITION */}
                  <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center space-x-2">
                          <Users className="h-5 w-5" />
                          <span>Neighboring Case Feed</span>
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant={showNeighborFeed ? "default" : "outline"}
                            size="sm"
                            onClick={() => setShowNeighborFeed(true)}
                            className="text-xs"
                          >
                            Feed
                          </Button>
                          <Button
                            variant={!showNeighborFeed ? "default" : "outline"}
                            size="sm"
                            onClick={() => setShowNeighborFeed(false)}
                            className="text-xs"
                          >
                            Stats
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">Cases filed ±15,000 receipt numbers from yours</p>
                    </CardHeader>
                    <CardContent>
                      {plan === "pro" ? (
                        <div className="space-y-4">
                          {/* Filters */}
                          <div className="flex flex-wrap gap-2">
                            <select
                              value={neighborFilter}
                              onChange={(e) => setNeighborFilter(e.target.value)}
                              className="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white"
                            >
                              <option value="all">All Status</option>
                              <option value="Approved">Approved</option>
                              <option value="RFE">RFE</option>
                              <option value="Denied">Denied</option>
                              <option value="Pending">Pending</option>
                            </select>
                            <select className="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white">
                              <option value="all">All Centers</option>
                              <option value="Vermont">Vermont SC</option>
                              <option value="California">California SC</option>
                              <option value="Texas">Texas SC</option>
                            </select>
                          </div>

                          {showNeighborFeed ? (
                            /* Scrollable Feed */
                            <div className="space-y-2 max-h-80 overflow-y-auto">
                              {neighborCases
                                .filter((case_) => neighborFilter === "all" || case_.status.includes(neighborFilter))
                                .map((case_, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                  >
                                    <div className="flex-1">
                                      <div className="flex items-center space-x-2">
                                        <p className="font-medium text-gray-900 text-sm">{case_.receipt}</p>
                                        <Badge
                                          variant={case_.status === "Approved" ? "default" : "secondary"}
                                          className={`text-xs ${
                                            case_.status === "Approved"
                                              ? "bg-green-100 text-green-800"
                                              : case_.status.includes("RFE")
                                                ? "bg-orange-100 text-orange-800"
                                                : case_.status === "Denied"
                                                  ? "bg-red-100 text-red-800"
                                                  : "bg-blue-100 text-blue-800"
                                          }`}
                                        >
                                          {case_.status}
                                        </Badge>
                                      </div>
                                      <p className="text-xs text-gray-600">
                                        {case_.days} days • {case_.date} • {case_.serviceCenter} SC
                                      </p>
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      {Math.abs(
                                        Number.parseInt(case_.receipt.slice(3, 13)) -
                                          Number.parseInt(receiptNumber.slice(3, 13)),
                                      )}{" "}
                                      away
                                    </div>
                                  </div>
                                ))}
                            </div>
                          ) : (
                            /* Statistics View */
                            <div className="space-y-4">
                              {/* Bar Graph */}
                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-700">Approved</span>
                                  <span className="font-semibold text-green-600">
                                    {Math.round((neighborStats.approved / neighborStats.total) * 100)}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                  <div
                                    className="bg-green-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${(neighborStats.approved / neighborStats.total) * 100}%` }}
                                  ></div>
                                </div>
                                <p className="text-xs text-gray-500">{neighborStats.approved.toLocaleString()} cases</p>
                              </div>

                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-700">Pending</span>
                                  <span className="font-semibold text-blue-600">
                                    {Math.round((neighborStats.pending / neighborStats.total) * 100)}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                  <div
                                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${(neighborStats.pending / neighborStats.total) * 100}%` }}
                                  ></div>
                                </div>
                                <p className="text-xs text-gray-500">{neighborStats.pending.toLocaleString()} cases</p>
                              </div>

                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-700">RFE</span>
                                  <span className="font-semibold text-orange-600">
                                    {Math.round((neighborStats.rfe / neighborStats.total) * 100)}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                  <div
                                    className="bg-orange-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${(neighborStats.rfe / neighborStats.total) * 100}%` }}
                                  ></div>
                                </div>
                                <p className="text-xs text-gray-500">{neighborStats.rfe.toLocaleString()} cases</p>
                              </div>

                              <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-700">Denied</span>
                                  <span className="font-semibold text-red-600">
                                    {Math.round((neighborStats.denied / neighborStats.total) * 100)}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                  <div
                                    className="bg-red-500 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${(neighborStats.denied / neighborStats.total) * 100}%` }}
                                  ></div>
                                </div>
                                <p className="text-xs text-gray-500">{neighborStats.denied.toLocaleString()} cases</p>
                              </div>

                              {/* Summary */}
                              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                                <p className="text-xs text-blue-800">
                                  <strong>Your neighbors:</strong> {neighborStats.total.toLocaleString()} cases filed
                                  within ±15,000 receipt numbers
                                </p>
                              </div>
                            </div>
                          )}

                          <Button variant="outline" size="sm" className="w-full bg-transparent">
                            View Detailed Analysis
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center py-6 space-y-3">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                            <Crown className="h-6 w-6 text-gray-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900 text-sm">Pro Feature</h3>
                            <p className="text-xs text-gray-600 mt-1">
                              See neighbor case insights and statistics with Pro plan
                            </p>
                          </div>
                          <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                            Upgrade to Pro
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Case Details - MOVED TO BOTTOM FOR LESS PROMINENCE */}
                </div>

                {/* Right Column - Analytics */}
                <div className="space-y-6">
                  {/* Queue Position Analysis - Pro Feature */}
                  <FeatureGate 
                    feature="Queue position analysis"
                    userPlan={userProfile?.subscription_status || null}
                    title="Queue Position Analysis" 
                    description="Get detailed insights into your position in the processing queue"
                  >
                    <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-lg">
                          <BarChart3 className="h-5 w-5" />
                          <span>Queue Position</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="text-center space-y-4">
                        <div className="text-4xl font-bold text-blue-600">#{caseData.queuePosition.toLocaleString()}</div>
                        <p className="text-sm text-gray-600">out of {caseData.totalInQueue.toLocaleString()} cases</p>

                        {/* Visual queue representation */}
                        <div className="bg-gray-100 rounded-lg p-4">
                          <div className="flex items-end justify-between h-20 space-x-1">
                            {[...Array(10)].map((_, i) => (
                              <div key={i} className="flex flex-col space-y-1 flex-1">
                                {/* Cases ahead of you - Blue bars */}
                                {i < 6 && (
                                  <div
                                    className={`bg-blue-500 rounded-t transition-all duration-300 ${
                                      i < 3 ? "h-12" : i < 5 ? "h-8" : "h-6"
                                    }`}
                                  ></div>
                                )}

                                {/* Your position - Special indicator */}
                                {i === 6 && (
                                  <div className="relative">
                                    <div className="bg-yellow-400 h-10 rounded-t border-2 border-yellow-600 relative">
                                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                        <div className="w-3 h-3 bg-yellow-600 rounded-full border-2 border-white"></div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Cases behind you - Gray bars */}
                                {i > 6 && (
                                  <div
                                    className={`bg-gray-300 rounded-t transition-all duration-300 ${
                                      i < 8 ? "h-4" : i < 9 ? "h-3" : "h-2"
                                    }`}
                                  ></div>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between text-xs text-gray-500 mt-3">
                            <span className="text-blue-600 font-medium">Cases Ahead</span>
                            <span className="text-yellow-600 font-bold">You</span>
                            <span className="text-gray-500 font-medium">Cases Behind</span>
                          </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-3">
                          <p className="text-xs text-blue-800">
                            You're ahead of {Math.round((1 - caseData.queuePosition / caseData.totalInQueue) * 100)}% of
                            cases in your category
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </FeatureGate>

                  {/* Status History Timeline - KEEP CURRENT POSITION */}
                  <Card className="shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle>Status History</CardTitle>
                      <p className="text-sm text-gray-600">Track all updates to your case</p>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                        <div className="space-y-6">
                          {statusHistory.map((item, index) => (
                            <div key={index} className="relative flex items-start space-x-4">
                              {/* Timeline dot */}
                              <div
                                className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-4 ${
                                  item.isActive ? "bg-blue-600 border-blue-200" : "bg-white border-gray-300"
                                }`}
                              >
                                {item.isActive ? (
                                  <Activity className="h-5 w-5 text-white" />
                                ) : (
                                  <CheckCircle className="h-5 w-5 text-gray-400" />
                                )}
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0 pb-6">
                                <div className="flex items-center justify-between mb-2">
                                  <h4
                                    className={`font-semibold text-sm ${item.isActive ? "text-blue-900" : "text-gray-900"}`}
                                  >
                                    {item.status}
                                  </h4>
                                  <span className="text-xs text-gray-500">{item.date}</span>
                                </div>
                                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
                                {item.isActive && (
                                  <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-800 text-xs">
                                    Current Status
                                  </Badge>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {activeTab === "cases" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">My Cases</h2>
                <Button onClick={handleAddCase}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Case
                </Button>
              </div>

              {/* Case List */}
              {isLoadingCases ? (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center py-8">
                      <div className="text-gray-500">Loading cases...</div>
                    </div>
                  </CardContent>
                </Card>
              ) : cases.length === 0 ? (
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <FileText className="h-12 w-12 text-gray-300 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No cases yet</h3>
                      <p className="text-gray-500 mb-4">Add your first case to start tracking your immigration status.</p>
                      <Button onClick={handleAddCase}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Your First Case
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {cases.map((case_, index) => (
                    <Card key={case_.id}>
                      <CardContent className="p-6">
                        <div
                          className="flex items-center space-x-4 cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
                          onClick={() => {
                            setSelectedCase(selectedCase === case_.id ? null : case_.id)
                            setCurrentCase(case_) // Update current case when clicked
                          }}
                        >
                          <div className="p-3 bg-blue-100 rounded-lg">
                            <FileText className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{case_.receipt_number}</h3>
                            <p className="text-sm text-gray-600">
                              {case_.form_type} • {case_.current_status || "Case Was Received"}
                            </p>
                            <p className="text-xs text-gray-500">
                              Filed: {case_.filed_date || case_.created_at?.split('T')[0]}
                            </p>
                            {case_.case_description && (
                              <p className="text-xs text-blue-600 mt-1">{case_.case_description}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              Active
                            </Badge>
                            <p className="text-xs text-gray-500 mt-1">
                              {Math.floor((Date.now() - new Date(case_.created_at).getTime()) / (1000 * 60 * 60 * 24))} days waiting
                            </p>
                          </div>
                          <ChevronRight
                            className={`h-5 w-5 text-gray-400 transition-transform ${selectedCase === case_.id ? "rotate-90" : ""}`}
                          />
                        </div>

                        {/* Expanded Case Details */}
                        {selectedCase === case_.id && currentCase && (
                          <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="space-y-6">
                              <div className="flex items-center justify-between mb-4">
                                <h4 className="text-lg font-semibold text-gray-900">Case Details</h4>
                                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                                  {case_.form_type}
                                </Badge>
                              </div>

                              <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                  <div className="flex items-center space-x-3">
                                    <FileText className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Receipt Number</p>
                                      <p className="text-lg font-semibold text-gray-900">{case_.receipt_number}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <MapPin className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Service Center</p>
                                      <p className="text-lg font-semibold text-gray-900">{getServiceCenterName(case_.service_center)}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <TrendingUp className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Approval Odds</p>
                                      <p className="text-lg font-semibold text-green-600">
                                        {case_.predictions?.[0]?.probability_percentage || 87}%
                                      </p>
                                    </div>
                                  </div>
                                </div>
                                <div className="space-y-4">
                                  <div className="flex items-center space-x-3">
                                    <Calendar className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Filing Date</p>
                                      <p className="text-lg font-semibold text-gray-900">
                                        {case_.filed_date || case_.created_at?.split('T')[0]}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <Clock className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Last Update</p>
                                      <p className="text-lg font-semibold text-gray-900">
                                        {case_.case_history?.[0]?.status_date || case_.updated_at?.split('T')[0]}
                                      </p>
                                      {case_.last_checked_at && (
                                        <p className="text-xs text-gray-500 mt-1">
                                          Last checked: {new Date(case_.last_checked_at).toLocaleDateString()}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <Users className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-700">Queue Position</p>
                                      <p className="text-lg font-semibold text-blue-600">
                                        #{case_.predictions?.[0]?.queue_position?.toLocaleString() || '2,847'}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Quick Actions */}
                              <div className="flex space-x-3 pt-4 border-t border-gray-100">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleCheckStatus(case_.id)}
                                  disabled={statusChecking[case_.id]}
                                  className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
                                >
                                  <RefreshCw className={`h-4 w-4 mr-2 ${statusChecking[case_.id] ? 'animate-spin' : ''}`} />
                                  {statusChecking[case_.id] ? 'Checking...' : 'Check Status'}
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Bell className="h-4 w-4 mr-2" />
                                  Set Alert
                                </Button>
                                <Button variant="outline" size="sm">
                                  <BarChart3 className="h-4 w-4 mr-2" />
                                  View Analytics
                                </Button>
                                <FeatureGate 
                                  feature="Export data & reports"
                                  userPlan={userProfile?.subscription_status || null}
                                  showUpgrade={false}
                                  fallback={
                                    <Link href="/pricing">
                                      <Button variant="outline" size="sm" className="text-gray-400 border-gray-300">
                                        <Crown className="h-4 w-4 mr-2" />
                                        Export (Pro)
                                      </Button>
                                    </Link>
                                  }
                                >
                                  <Button variant="outline" size="sm">
                                    <FileText className="h-4 w-4 mr-2" />
                                    Export Data
                                  </Button>
                                </FeatureGate>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Add more cases footer */}
              {cases.length > 0 && (
                <div className="text-center py-8">
                  <div className="text-gray-500 mb-4">
                    <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>You have {cases.length} case{cases.length !== 1 ? 's' : ''} being tracked</p>
                  </div>
                  <Button variant="outline" onClick={handleAddCase}>
                    <Plus className="h-4 w-4 mr-2" />
                    Track Another Case
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              {currentCase && currentCase.form_type && currentCase.service_center ? (
                <AnalyticsDashboard 
                  formType={currentCase.form_type}
                  serviceCenter={currentCase.service_center}
                />
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Case Data Available</h3>
                  <p className="text-gray-600 mb-6">Add a case to view detailed USCIS analytics and processing insights.</p>
                  <Button onClick={handleAddCase} className="bg-blue-600 text-white hover:bg-blue-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Case
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === "alerts" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Alert Settings</h2>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-5 w-5" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Email Notifications</h4>
                        <p className="text-sm text-gray-600">Get notified when your case status changes</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Enabled
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">SMS Alerts</h4>
                        <p className="text-sm text-gray-600">Instant text notifications</p>
                      </div>
                      {plan === "pro" ? (
                        <Button variant="outline" size="sm">
                          Configure
                        </Button>
                      ) : (
                        <Badge variant="outline">Pro Only</Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">Weekly Summary</h4>
                        <p className="text-sm text-gray-600">Get a weekly digest of your case progress</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Enabled
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "community" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Community Access</h2>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {plan === "pro" ? "Pro Member" : "Basic Member"}
                </Badge>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Card
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.open("/community?community=h1b", "_blank")}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🏢</div>
                    <h3 className="font-semibold text-gray-900 mb-2">H1B Community</h3>
                    <p className="text-sm text-gray-600 mb-4">Connect with H1B applicants and share experiences</p>
                    <div className="text-sm text-blue-600">8,234 members</div>
                  </CardContent>
                </Card>

                <Card
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.open("/community?community=l1", "_blank")}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🌐</div>
                    <h3 className="font-semibold text-gray-900 mb-2">L1 Community</h3>
                    <p className="text-sm text-gray-600 mb-4">L1A and L1B visa discussions and support</p>
                    <div className="text-sm text-blue-600">2,156 members</div>
                  </CardContent>
                </Card>

                <Card
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.open("/community?community=greencard", "_blank")}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🟢</div>
                    <h3 className="font-semibold text-gray-900 mb-2">Green Card Community</h3>
                    <p className="text-sm text-gray-600 mb-4">I-485 and permanent residency discussions</p>
                    <div className="text-sm text-blue-600">5,678 members</div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-blue-600 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-blue-900">Community Guidelines</h3>
                      <p className="text-blue-800 mt-2">
                        Our community is built on mutual support and respect. Share your experiences, ask questions, and
                        help others navigate their immigration journey.
                      </p>
                      <ul className="mt-3 text-sm text-blue-700 space-y-1">
                        <li>• Be respectful and supportive to all members</li>
                        <li>• Share accurate information and experiences</li>
                        <li>• Protect personal information (use partial receipt numbers)</li>
                        <li>• Search before posting to avoid duplicates</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Add Case Modal */}
      {showAddCaseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Add New Case</h2>
                <button
                  onClick={() => setShowAddCaseModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Form Type Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-700">Form Type *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleFormChange("formType", "I-129")}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        newCaseForm.formType === "I-129"
                          ? "border-blue-500 bg-blue-50 text-blue-900"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-semibold">I-129</div>
                      <div className="text-sm text-gray-600">H-1B, L-1A</div>
                    </button>
                    <button
                      onClick={() => handleFormChange("formType", "I-485")}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        newCaseForm.formType === "I-485"
                          ? "border-blue-500 bg-blue-50 text-blue-900"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-semibold">I-485</div>
                      <div className="text-sm text-gray-600">Green Card</div>
                    </button>
                  </div>
                </div>

                {/* Receipt Number */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Receipt Number *</label>
                  <input
                    type="text"
                    value={newCaseForm.receiptNumber}
                    onChange={(e) => handleFormChange("receiptNumber", e.target.value)}
                    placeholder="EAC2390012345"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      formErrors.receiptNumber ? "border-red-300" : "border-gray-300"
                    }`}
                    maxLength={13}
                  />
                  {formErrors.receiptNumber && <p className="text-sm text-red-600">{formErrors.receiptNumber}</p>}
                  <p className="text-xs text-gray-500">Format: 3 letters + 10 digits</p>

                  {/* Service Center Detection */}
                  {newCaseForm.receiptNumber.length >= 3 && getServiceCenter(newCaseForm.receiptNumber) && (
                    <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-blue-800">
                        <strong>Service Center:</strong> {getServiceCenter(newCaseForm.receiptNumber)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Case Nickname */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Case Nickname (Optional)</label>
                  <input
                    type="text"
                    value={newCaseForm.nickname}
                    onChange={(e) => handleFormChange("nickname", e.target.value)}
                    placeholder="e.g., My H1B Extension, Green Card Application"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    maxLength={50}
                  />
                  <p className="text-xs text-gray-500">Help you identify this case easily</p>
                </div>

                {/* Filing Date */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Filing Date (Optional)</label>
                  <input
                    type="date"
                    value={newCaseForm.filingDate}
                    onChange={(e) => handleFormChange("filingDate", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <div className="flex items-start space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400 mt-0.5" />
                    <p className="text-xs text-gray-500">Helps us provide more accurate timeline forecasts</p>
                  </div>
                </div>

                {/* Plan Limitation Warning for Basic Users */}
                {plan === "basic" && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start space-x-2">
                      <Crown className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-yellow-800">Basic Plan Limit</p>
                        <p className="text-xs text-yellow-700 mt-1">
                          You can track up to 3 cases with Basic plan. Upgrade to Pro for unlimited case tracking.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setShowAddCaseModal(false)}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitCase}
                  className="flex-1 bg-black text-white hover:bg-gray-800"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Adding...</span>
                    </div>
                  ) : (
                    "Add Case"
                  )}
                </Button>
              </div>

              {/* Help Text */}
              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  Can't find your receipt number?{" "}
                  <button className="text-blue-600 hover:underline">Learn where to find it</button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl max-w-md w-full mx-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Profile</h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {isLoadingProfile ? (
              <div className="flex items-center justify-center py-8">
                <div className="text-gray-500">Loading profile...</div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Profile Info */}
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src="/placeholder.svg" alt={userProfile?.full_name || 'User'} />
                    <AvatarFallback className="bg-blue-500 text-white text-xl font-semibold">
                      {userProfile?.full_name
                        ? userProfile.full_name
                            .split(" ")
                            .map((n: string) => n[0])
                            .join("")
                        : 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {userProfile?.full_name || 'User'}
                  </h3>
                  <p className="text-gray-600">{userProfile?.email}</p>
                </div>

                {/* Account Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-700">Plan</span>
                    <div className="flex items-center space-x-2">
                      {userProfile?.subscription_plan === 'pro' ? (
                        <Crown className="h-4 w-4 text-yellow-600" />
                      ) : (
                        <Zap className="h-4 w-4 text-blue-600" />
                      )}
                      <span className="font-medium">
                        {userProfile?.subscription_plan === 'pro' ? 'Pro Plan' : 'Basic Plan'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-700">Cases Tracked</span>
                    <span className="font-medium">{cases.length}</span>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-700">Member Since</span>
                    <span className="font-medium">
                      {userProfile?.created_at 
                        ? new Date(userProfile.created_at).toLocaleDateString('en-US', { 
                            month: 'long', 
                            year: 'numeric' 
                          })
                        : 'Recently'}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4">
                  {(userProfile?.subscription_status === 'pro' || userProfile?.subscription_status === 'trial') ? (
                    <Button 
                      onClick={handleManageSubscription}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white"
                    >
                      <Crown className="h-4 w-4 mr-2" />
                      Manage Subscription
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => {
                        setShowProfileModal(false)
                        window.location.href = '/pricing'
                      }}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                    >
                      <Crown className="h-4 w-4 mr-2" />
                      Upgrade to Pro
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => setShowProfileModal(false)}
                    className="flex-1"
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      </div>
    </>
  )
}

// The dashboard should already be using Inter font from the root layout.
// If you're still seeing a different font, it might be due to browser caching.
// Try hard refreshing the page (Ctrl+F5 or Cmd+Shift+R) to see the Inter font.

// No code changes needed - the Inter font from app/layout.tsx should apply to all pages including the dashboard.
