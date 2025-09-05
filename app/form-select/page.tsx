"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, ArrowLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

export default function FormSelectPage() {
  const searchParams = useSearchParams()
  const source = searchParams.get("source")
  const isFromCommunity = source === "community"
  const isNewUser = searchParams.get("new") === "true"
  const supabase = createClientComponentClient()

  const [selectedForm, setSelectedForm] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  // Check authentication status
  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setIsAuthenticated(!!user)
    }
    
    checkAuth()
  }, [])

  const handleFormSelect = (formType: string) => {
    setSelectedForm(formType)
    
    // If not authenticated, redirect to signup with form type
    if (!isAuthenticated) {
      window.location.href = `/signup?form=${formType.toLowerCase()}`
    } else {
      // If authenticated, go to enter-case
      const newParam = isNewUser ? '&new=true' : ''
      window.location.href = `/enter-case?form=${formType.toLowerCase()}${newParam}`
    }
  }

  const formTypes = [
    {
      id: "i129",
      title: "I-129",
      subtitle: "Nonimmigrant Worker Petition",
      description: "H-1B, L-1A, L-1B, O-1, and other work visas",
      color: "blue",
      popular: true,
      examples: ["H-1B Initial", "H-1B Extension", "L-1A Transfer", "L-1B Specialist", "O-1 Artist/Athlete"],
    },
    {
      id: "i140",
      title: "I-140",
      subtitle: "Immigrant Petition for Alien Worker",
      description: "Green Card petition by employer (EB-1, EB-2, EB-3)",
      color: "purple",
      popular: true,
      examples: ["EB-1A Extraordinary Ability", "EB-2 Advanced Degree", "EB-3 Skilled Worker", "National Interest Waiver"],
    },
    {
      id: "i485",
      title: "I-485",
      subtitle: "Application to Adjust Status",
      description: "Green Card application (Adjustment of Status)",
      color: "green",
      popular: false,
      examples: ["Employment-based Green Card", "Family-based Green Card", "Asylum-based Adjustment"],
    },
  ]

  return (
    <div className="min-h-screen bg-[#FDFCF7] flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <Link href="/" className="text-xl font-bold text-gray-900">
              H1BTracker
            </Link>
            <div className="w-16"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">Form Type</span>
              </div>
              <div className="w-8 h-px bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <span className="ml-2 text-sm text-gray-500">Receipt Number</span>
              </div>
              <div className="w-8 h-px bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <span className="ml-2 text-sm text-gray-500">Account</span>
              </div>
              <div className="w-8 h-px bg-gray-300"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-medium">
                  4
                </div>
                <span className="ml-2 text-sm text-gray-500">Plan</span>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            {isFromCommunity && (
              <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full mb-4">
                <FileText className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-blue-800">Join Community Access</span>
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {isFromCommunity ? "Choose Your Case Type to Access Community" : "What type of case are you tracking?"}
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {isFromCommunity
                ? "Select your immigration form type to join our community and connect with other applicants"
                : "Select your immigration form type to get started with personalized case tracking"}
            </p>
          </div>

          {/* Form Selection Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {formTypes.map((form) => (
              <Card
                key={form.id}
                className={`relative border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                  selectedForm === form.id ? "border-black shadow-lg" : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => handleFormSelect(form.id)}
              >
                {form.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-black text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}

                <CardContent className="p-8">
                  <div className="text-center space-y-6">
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 bg-${form.color}-100 rounded-2xl flex items-center justify-center mx-auto`}
                    >
                      <FileText className={`h-8 w-8 text-${form.color}-600`} />
                    </div>

                    {/* Title and Description */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{form.title}</h3>
                        <p className="text-lg font-medium text-gray-700">{form.subtitle}</p>
                      </div>
                      <p className="text-gray-600">{form.description}</p>
                    </div>

                    {/* Examples */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Common Types:</h4>
                      <div className="space-y-2">
                        {form.examples.map((example, index) => (
                          <div key={index} className="flex items-center justify-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                            <span className="text-sm text-gray-600">{example}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="pt-4">
                      <Button
                        className={`w-full ${
                          form.color === "blue" ? "bg-blue-600 hover:bg-blue-700" : 
                          form.color === "purple" ? "bg-purple-600 hover:bg-purple-700" :
                          "bg-green-600 hover:bg-green-700"
                        } text-white`}
                        size="lg"
                      >
                        Select {form.title}
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Help Section */}
          <div className="mt-16 text-center">
            <div className="bg-gray-50 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Not sure which form you have?</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Check your receipt notice</p>
                    <p className="text-sm text-gray-600">
                      Look for "Form I-129" or "Form I-485" at the top of your USCIS receipt notice
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Check your receipt number</p>
                    <p className="text-sm text-gray-600">
                      The first 3 letters indicate the service center (EAC, WAC, MSC, etc.)
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/help/form-types" className="text-blue-600 hover:text-blue-700 font-medium">
                  Learn more about form types →
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Join thousands of applicants</h3>
                <p className="text-gray-600">Track your case with confidence using H1BTracker</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">15,420+</div>
                  <div className="text-sm text-gray-600">Cases tracked</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">87%</div>
                  <div className="text-sm text-gray-600">Prediction accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-sm text-gray-600">Live monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
