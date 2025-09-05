"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, FileText, MapPin, AlertCircle, CheckCircle, Loader2, Crown } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { getMaxCases, canAddCase, getEffectivePlan } from "@/lib/subscription"

const serviceCenters = {
  MSC: "National Benefits Center (NBC)",
  EAC: "Vermont Service Center",
  WAC: "California Service Center", 
  TSC: "Texas Service Center",
  VSC: "Vermont Service Center",
  CSC: "California Service Center",
  NSC: "Nebraska Service Center",
  PSC: "Potomac Service Center",
  YSC: "Potomac Service Center",
  IOE: "USCIS Electronic Immigration System",
  NBC: "National Benefits Center",
  LIN: "Nebraska Service Center",
  SRC: "Texas Service Center",
}

export default function EnterCasePage() {
  const searchParams = useSearchParams()
  const formType = searchParams.get("form") || "i129"

  const [receiptNumber, setReceiptNumber] = useState("")
  const [caseNickname, setCaseNickname] = useState("")
  const [filingDate, setFilingDate] = useState("")
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [detectedCenter, setDetectedCenter] = useState("")
  const [userProfile, setUserProfile] = useState<any>(null)
  const [currentCaseCount, setCurrentCaseCount] = useState(0)
  const [isLoadingProfile, setIsLoadingProfile] = useState(true)

  // Load user profile and case count
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const [casesResponse, profileResponse] = await Promise.all([
          fetch('/api/cases'),
          fetch('/api/profile')
        ])

        if (casesResponse.ok) {
          const casesData = await casesResponse.json()
          setCurrentCaseCount(casesData.cases?.length || 0)
        }

        if (profileResponse.ok) {
          const profileData = await profileResponse.json()
          setUserProfile(profileData.profile)
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setIsLoadingProfile(false)
      }
    }
    
    loadUserData()
  }, [])

  // Auto-format receipt number and detect service center
  useEffect(() => {
    const formatted = receiptNumber.toUpperCase().replace(/[^A-Z0-9]/g, "")
    if (formatted !== receiptNumber) {
      setReceiptNumber(formatted)
    }

    // Detect service center
    const prefix = formatted.substring(0, 3)
    if (serviceCenters[prefix as keyof typeof serviceCenters]) {
      setDetectedCenter(serviceCenters[prefix as keyof typeof serviceCenters])
    } else {
      setDetectedCenter("")
    }
  }, [receiptNumber])

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    // Receipt number validation
    if (!receiptNumber) {
      newErrors.receiptNumber = "Receipt number is required"
    } else if (receiptNumber.length !== 13) {
      newErrors.receiptNumber = "Receipt number must be 13 characters"
    } else if (!/^[A-Z]{3}[0-9]{10}$/.test(receiptNumber)) {
      newErrors.receiptNumber = "Invalid receipt number format (e.g., MSC2190012345)"
    }

    // Filing date validation (optional but if provided, should be valid)
    if (filingDate) {
      const date = new Date(filingDate)
      const today = new Date()
      if (date > today) {
        newErrors.filingDate = "Filing date cannot be in the future"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    // Check case count limits
    const userPlan = getEffectivePlan(userProfile)
    if (!canAddCase(userPlan, currentCaseCount)) {
      const maxCases = getMaxCases(userPlan)
      setErrors({ 
        general: `You've reached the maximum of ${maxCases} case${maxCases === 1 ? '' : 's'} for your ${userPlan || 'current'} plan. Upgrade to Pro to track up to 5 cases.` 
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Save case to database
      const response = await fetch('/api/cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          receipt_number: receiptNumber,
          form_type: formType.toUpperCase().replace(/(\w)(\d)/, '$1-$2'),
          case_type: formType === 'i129' ? 'H1B_RENEWAL' : formType === 'i140' ? 'GREEN_CARD_PETITION' : 'GREEN_CARD',
          filing_date: filingDate || null,
          case_nickname: caseNickname || null,
          service_center: detectedCenter ? Object.keys(serviceCenters).find(key => 
            serviceCenters[key as keyof typeof serviceCenters] === detectedCenter
          ) : null
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        setErrors({ general: result.error || 'Failed to save case' })
        return
      }

      // For new users, redirect to pricing to choose a plan
      const isNewUser = new URLSearchParams(window.location.search).get('new') === 'true'
      
      if (isNewUser || currentCaseCount === 0) {
        // First case for new user - redirect to pricing
        window.location.href = `/pricing?new=true&case=${result.case.id}`
      } else {
        // Existing user - redirect to dashboard
        window.location.href = `/dashboard?new=true&case=${result.case.id}`
      }
    } catch (error) {
      console.error('Error saving case:', error)
      setErrors({ general: 'Network error. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const formConfig = {
    i129: {
      title: "I-129",
      subtitle: "H1B Petition",
      color: "blue",
      icon: FileText,
    },
    i140: {
      title: "I-140",
      subtitle: "Green Card Petition",
      color: "purple",
      icon: FileText,
    },
    i485: {
      title: "I-485",
      subtitle: "Green Card Application",
      color: "green",
      icon: FileText,
    },
  }

  const config = formConfig[formType as keyof typeof formConfig] || formConfig.i129

  return (
    <div className="min-h-screen bg-[#FDFCF7] flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/form-select" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Form Selection</span>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">2</span>
              </div>
              <span className="text-sm font-medium text-gray-900">Enter Case Details</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <div className="text-center mb-8">
            <div
              className={`w-16 h-16 bg-${config.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4`}
            >
              <config.icon className={`h-8 w-8 text-${config.color}-600`} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Add Your {config.title} Case</h1>
            <Badge variant="secondary" className={`bg-${config.color}-100 text-${config.color}-800`}>
              {config.subtitle}
            </Badge>
          </div>

          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">Case Information</CardTitle>
            </CardHeader>
            <CardContent>
              {/* General Error Display */}
              {errors.general && (
                <Alert className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-700">{errors.general}</AlertDescription>
                </Alert>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Receipt Number */}
                <div className="space-y-2">
                  <Label htmlFor="receiptNumber" className="text-sm font-medium text-gray-700">
                    Receipt Number *
                  </Label>
                  <Input
                    id="receiptNumber"
                    type="text"
                    placeholder="e.g., MSC2190012345"
                    value={receiptNumber}
                    onChange={(e) => setReceiptNumber(e.target.value)}
                    className={`${errors.receiptNumber ? "border-red-500" : ""}`}
                    maxLength={13}
                  />
                  {errors.receiptNumber && (
                    <p className="text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.receiptNumber}</span>
                    </p>
                  )}
                  {detectedCenter && !errors.receiptNumber && (
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <MapPin className="h-4 w-4" />
                      <span>Service Center: {detectedCenter}</span>
                    </div>
                  )}
                </div>

                {/* Case Nickname */}
                <div className="space-y-2">
                  <Label htmlFor="caseNickname" className="text-sm font-medium text-gray-700">
                    Case Nickname (Optional)
                  </Label>
                  <Input
                    id="caseNickname"
                    type="text"
                    placeholder="e.g., My H1B Extension"
                    value={caseNickname}
                    onChange={(e) => setCaseNickname(e.target.value)}
                    maxLength={50}
                  />
                  <p className="text-xs text-gray-500">Give your case a memorable name for easy identification</p>
                </div>

                {/* Filing Date */}
                <div className="space-y-2">
                  <Label htmlFor="filingDate" className="text-sm font-medium text-gray-700">
                    Filing Date (Optional)
                  </Label>
                  <Input
                    id="filingDate"
                    type="date"
                    value={filingDate}
                    onChange={(e) => setFilingDate(e.target.value)}
                    className={`${errors.filingDate ? "border-red-500" : ""}`}
                  />
                  {errors.filingDate && (
                    <p className="text-sm text-red-600 flex items-center space-x-1">
                      <AlertCircle className="h-4 w-4" />
                      <span>{errors.filingDate}</span>
                    </p>
                  )}
                  <p className="text-xs text-gray-500">When did you file this case with USCIS?</p>
                </div>

                {/* Plan Limitation Warning */}
                {!isLoadingProfile && userProfile && (
                  <Alert className={
                    !canAddCase(getEffectivePlan(userProfile), currentCaseCount) 
                      ? "border-red-500 bg-red-50" 
                      : currentCaseCount >= getMaxCases(getEffectivePlan(userProfile)) - 1 
                        ? "border-yellow-500 bg-yellow-50" 
                        : ""
                  }>
                    {!canAddCase(getEffectivePlan(userProfile), currentCaseCount) ? (
                      <Crown className="h-4 w-4 text-red-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4" />
                    )}
                    <AlertDescription>
                      {!canAddCase(getEffectivePlan(userProfile), currentCaseCount) ? (
                        <div className="space-y-2">
                          <p><strong>Case limit reached:</strong> You've used {currentCaseCount} of {getMaxCases(getEffectivePlan(userProfile))} cases on your {getEffectivePlan(userProfile) || 'current'} plan.</p>
                          <Link href="/pricing">
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                              <Crown className="mr-2 h-4 w-4" />
                              Upgrade to Pro - Track 5 Cases
                            </Button>
                          </Link>
                        </div>
                      ) : (
                        <p>
                          <strong>{getEffectivePlan(userProfile) === 'basic' ? 'Basic Plan' : 'Current Plan'}:</strong> Using {currentCaseCount} of {getMaxCases(getEffectivePlan(userProfile))} cases.
                          {getEffectivePlan(userProfile) === 'basic' && (
                            <>
                              {" "}
                              <Link href="/pricing" className="text-purple-600 hover:text-purple-800 font-medium">
                                Upgrade to Pro
                              </Link> to track up to 5 cases with advanced features.
                            </>
                          )}
                        </p>
                      )}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  className={`w-full bg-${config.color}-600 hover:bg-${config.color}-700 text-white`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding Case...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Add Case & Continue
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Help Text */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-2">Need help finding your receipt number?</p>
            <Link href="/help/receipt-number" className="text-blue-600 hover:text-blue-700 font-medium">
              Learn where to find it →
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
