"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Bell, Clock, TrendingUp, Menu, Activity, Users, Calendar, X } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7] flex flex-col">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-[#FDFCF7]/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Activity className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">H1BTracker</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/community" className="text-gray-700 hover:text-gray-900 transition-colors">
                Community
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-gray-900 transition-colors">
                Blog
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                  Login
                </Button>
              </Link>
              <Link href="/form-select">
                <Button className="bg-black text-white hover:bg-gray-800">Get Started</Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="icon" onClick={toggleMobileMenu}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-[#FDFCF7]">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link
                  href="/community"
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Community
                </Link>
                <Link
                  href="/blog"
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Blog
                </Link>
                <div className="border-t border-gray-200 pt-4 pb-3">
                  <div className="flex flex-col space-y-3 px-3">
                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-gray-700 hover:text-gray-900">
                        Login
                      </Button>
                    </Link>
                    <Link href="/form-select" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full bg-black text-white hover:bg-gray-800">Get Started</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content - Always first on mobile */}
            <div className="space-y-6 sm:space-y-8 order-1 text-center lg:text-left">
              <div className="space-y-4 sm:space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Track your H1B or Green Card status with clarity.
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  Personalized processing forecasts, live updates, and case insights for I-129 and I-485 applicants.
                </p>

                {/* Feature List */}
                <div className="space-y-3 sm:space-y-4 text-left max-w-md mx-auto lg:mx-0">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Personalized USCIS timeline</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Live position tracking</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Next status prediction odds</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Neighboring case feed</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Status history timeline</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">
                      Email alerts for status changes
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <Link href="/form-select">
                  <Button
                    size="lg"
                    className="bg-black text-white hover:bg-gray-800 text-lg px-8 py-4 w-full sm:w-auto"
                  >
                    Start Free Tracking
                  </Button>
                </Link>
                <p className="text-sm text-gray-500 mt-2">7 day free trial</p>
              </div>
            </div>

            {/* Right Column - Dashboard Mockup - Second on mobile */}
            <div className="relative order-2">
              <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-100 max-w-lg mx-auto">
                <div className="space-y-6">
                  {/* Header with H1BTracker Logo */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      <span className="text-sm font-bold text-gray-900">H1BTracker</span>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>

                  {/* Case Info */}
                  <div className="text-center space-y-2">
                    <h3 className="text-lg font-bold text-gray-900">WAC249067293</h3>
                    <div className="space-y-1">
                      <p className="font-medium text-gray-900">Case Was Received</p>
                      <p className="text-sm text-gray-600">Last status change: 13 days ago</p>
                    </div>
                  </div>

                  {/* Charts Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Your Estimate */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Estimate</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Oct 16</span>
                          <span>Nov 21</span>
                        </div>
                        <div className="flex space-x-1">
                          <div className="flex-1 bg-blue-200 h-4 rounded-l"></div>
                          <div className="flex-1 bg-blue-400 h-4"></div>
                          <div className="flex-1 bg-blue-500 h-4"></div>
                          <div className="flex-1 bg-blue-300 h-4 rounded-r"></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>25%</span>
                          <span>25%</span>
                          <span>25%</span>
                          <span>25%</span>
                        </div>
                      </div>
                    </div>

                    {/* Your Position */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Position</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>start</span>
                          <span>today</span>
                        </div>
                        <Progress value={65} className="h-3" />
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>47153</span>
                          <span>26611</span>
                        </div>
                      </div>
                    </div>

                    {/* Your Odds */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Odds</h4>
                      <div className="flex justify-between">
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full border-4 border-green-500 border-t-gray-200 mx-auto mb-1"></div>
                          <div className="text-xs">
                            <div className="font-semibold text-green-600">58.3%</div>
                            <div className="text-gray-600">Approved</div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full border-4 border-orange-400 border-t-gray-200 mx-auto mb-1"></div>
                          <div className="text-xs">
                            <div className="font-semibold text-orange-600">34.5%</div>
                            <div className="text-gray-600">RFE</div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full border-4 border-red-500 border-t-gray-200 mx-auto mb-1"></div>
                          <div className="text-xs">
                            <div className="font-semibold text-red-600">7.2%</div>
                            <div className="text-gray-600">Denied</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Processing Time */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Processing Time</h4>
                      <div className="flex items-end justify-between h-12">
                        <div className="w-2 bg-green-500 h-8 rounded-t"></div>
                        <div className="w-2 bg-green-400 h-6 rounded-t"></div>
                        <div className="w-2 bg-green-300 h-4 rounded-t"></div>
                        <div className="w-2 bg-orange-400 h-3 rounded-t"></div>
                        <div className="w-2 bg-red-400 h-2 rounded-t"></div>
                        <div className="w-2 bg-red-500 h-1 rounded-t"></div>
                      </div>
                    </div>
                  </div>

                  {/* Neighbors Chart */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Neighbors</h4>
                    <div className="flex items-end justify-between h-16 space-x-1">
                      {[...Array(12)].map((_, i) => (
                        <div key={i} className="flex flex-col space-y-0.5 flex-1">
                          <div
                            className={`bg-green-500 rounded-t ${i % 3 === 0 ? "h-8" : i % 3 === 1 ? "h-6" : "h-4"}`}
                          ></div>
                          <div className={`bg-blue-400 ${i % 4 === 0 ? "h-4" : i % 4 === 1 ? "h-3" : "h-2"}`}></div>
                          <div className={`bg-orange-400 ${i % 2 === 0 ? "h-2" : "h-1"}`}></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements - Hidden on mobile for cleaner look */}
              <div className="hidden sm:block absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-xs font-medium text-gray-900">+2.3% this week</span>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100">
                <div className="flex items-center space-x-2">
                  <Bell className="h-4 w-4 text-blue-500" />
                  <span className="text-xs font-medium text-gray-900">Live updates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-16 bg-[#FDFCF7]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why choose H1BTracker over others?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how we compare to Trackitt and other immigration tracking platforms
            </p>
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 max-w-4xl mx-auto">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <th className="text-left py-6 px-8 font-bold text-gray-900 text-lg w-2/5">Feature</th>
                      <th className="text-center py-6 px-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l border-r border-green-100">
                        <div className="flex items-center justify-center space-x-3">
                          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                            <Activity className="h-5 w-5 text-white" />
                          </div>
                          <span className="font-bold text-green-800 text-lg">H1BTracker</span>
                        </div>
                      </th>
                      <th className="text-center py-6 px-6 font-bold text-gray-700 text-lg">Trackitt & Others</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Personalized Timeline Estimates</div>
                        <div className="text-sm text-gray-500 mt-1">AI-powered predictions based on your case</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Advanced AI Engine</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Generic dates only</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Next Status Probability</div>
                        <div className="text-sm text-gray-500 mt-1">RFE, Approval, or Denial odds</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>ML-Powered Odds</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Not available</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Real-time Position Tracking</div>
                        <div className="text-sm text-gray-500 mt-1">Know your exact place in queue</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Receipt-based Tracking</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Not shown</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Neighbor Case Feed</div>
                        <div className="text-sm text-gray-500 mt-1">Live updates from similar cases</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Live & Transparent</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Forum posts only</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Email Notifications</div>
                        <div className="text-sm text-gray-500 mt-1">Instant alerts for status changes</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Real-time Alerts</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>No alerts</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Modern Interface</div>
                        <div className="text-sm text-gray-500 mt-1">Clean, mobile-friendly design</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Mobile-First Design</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Outdated layout</span>
                        </div>
                      </td>
                    </tr>

                    <tr className="hover:bg-gray-50/50 transition-all duration-200">
                      <td className="py-5 px-8">
                        <div className="font-semibold text-gray-900">Privacy & Security</div>
                        <div className="text-sm text-gray-500 mt-1">End-to-end encryption</div>
                      </td>
                      <td className="py-5 px-6 text-center bg-green-50/30 border-l border-r border-green-100">
                        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Bank-level Security</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                          <span>Basic protection</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Mobile Comparison Cards */}
          <div className="lg:hidden space-y-4">
            {[
              {
                feature: "Personalized Timeline Estimates",
                description: "AI-powered predictions based on your case",
                visatracker: "Advanced AI Engine",
                others: "Generic dates only",
              },
              {
                feature: "Next Status Probability",
                description: "RFE, Approval, or Denial odds",
                visatracker: "ML-Powered Odds",
                others: "Not available",
              },
              {
                feature: "Real-time Position Tracking",
                description: "Know your exact place in queue",
                visatracker: "Receipt-based Tracking",
                others: "Not shown",
              },
              {
                feature: "Neighbor Case Feed",
                description: "Live updates from similar cases",
                visatracker: "Live & Transparent",
                others: "Forum posts only",
              },
              {
                feature: "Email Notifications",
                description: "Instant alerts for status changes",
                visatracker: "Real-time Alerts",
                others: "No alerts",
              },
              {
                feature: "Modern Interface",
                description: "Clean, mobile-friendly design",
                visatracker: "Mobile-First Design",
                others: "Outdated layout",
              },
              {
                feature: "Privacy & Security",
                description: "End-to-end encryption",
                visatracker: "Bank-level Security",
                others: "Basic protection",
              },
            ].map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="font-bold text-gray-900 text-lg">{item.feature}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center">
                          <Activity className="h-4 w-4 text-white" />
                        </div>
                        <span className="font-bold text-green-800">H1BTracker</span>
                      </div>
                      <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{item.visatracker}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <span className="font-semibold text-gray-700">Others</span>
                      <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        <span>{item.others}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA after comparison */}
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-8 text-gray-900 shadow-xl border border-gray-100 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Ready to experience the difference?</h3>
              <p className="text-gray-600 mb-6 text-lg max-w-2xl mx-auto">
                Join thousands of users who switched from outdated platforms to H1BTracker's modern, AI-powered
                tracking.
              </p>
              <Link href="/form-select">
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800 text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Start Free Trial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#FDFCF7]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to track your case
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get the insights and updates you need to stay informed about your immigration case.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Personalized Estimates</h3>
                <p className="text-gray-600">
                  See when your case might be approved based on current processing times and trends.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                  <BarChart3 className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Track Your Position</h3>
                <p className="text-gray-600">
                  Know where you stand in the USCIS line with real-time queue position updates.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Status Odds</h3>
                <p className="text-gray-600">
                  Understand the chances of your next update with data-driven probability insights.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Bell className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Live Alerts</h3>
                <p className="text-gray-600">
                  Be the first to know when your status changes with instant notifications.
                </p>
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Neighboring Case Feed</h3>
                <p className="text-gray-600">
                  See how similar cases are progressing and learn from others' experiences in real-time.
                </p>
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Calendar className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Status History Timeline</h3>
                <p className="text-gray-600">
                  Track every update and milestone in your case with a detailed chronological timeline.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 bg-[#FDFCF7]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Ready to track your case?</h2>
            <p className="text-xl text-gray-600">
              Join thousands of applicants who trust H1BTracker for their immigration journey.
            </p>
            <div className="space-y-3">
              <Link href="/form-select">
                <Button size="lg" className="bg-black text-white hover:bg-gray-800 text-lg px-8 py-4">
                  Start Free Tracking
                </Button>
              </Link>
              <p className="text-sm text-gray-500">7 day free trial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-500" />
                <h3 className="text-lg font-semibold">H1BTracker</h3>
              </div>
              <p className="text-gray-400">Track your immigration case with confidence and clarity.</p>

              {/* Add social media icons here */}
              <div className="flex space-x-4">
                <a
                  href="https://twitter.com/h1btracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com/@h1btracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <span className="sr-only">YouTube</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93-.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://tiktok.com/@h1btracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <span className="sr-only">TikTok</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/h1btracker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <div className="space-y-2">
                <Link href="/form-select" className="block text-gray-400 hover:text-white transition-colors">
                  I-129 Case Tracker
                </Link>
                <Link href="/form-select" className="block text-gray-400 hover:text-white transition-colors">
                  I-140 Case Tracker
                </Link>
                <Link href="/form-select" className="block text-gray-400 hover:text-white transition-colors">
                  I-485 Case Tracker
                </Link>
                <Link href="/community" className="block text-gray-400 hover:text-white transition-colors">
                  Community
                </Link>
                <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Resources</h4>
              <div className="space-y-2">
                <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
                <Link href="/help" className="block text-gray-400 hover:text-white transition-colors">
                  Help Center
                </Link>
                <Link href="/guides" className="block text-gray-400 hover:text-white transition-colors">
                  Guides
                </Link>
                <Link href="/h1b-visa-jobs" className="block text-gray-400 hover:text-white transition-colors">
                  H1B Visa Jobs
                  <span className="text-xs ml-2 bg-blue-500 text-white px-2 py-0.5 rounded">Coming Soon</span>
                </Link>
                <Link href="/h1b-salary-database" className="block text-gray-400 hover:text-white transition-colors">
                  H1B Salary Database
                  <span className="text-xs ml-2 bg-blue-500 text-white px-2 py-0.5 rounded">Coming Soon</span>
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <div className="space-y-2">
                <Link href="/about" className="block text-gray-400 hover:text-white transition-colors">
                  About
                </Link>
                <Link href="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="block text-gray-400 hover:text-white transition-colors">
                  Terms
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} H1BTracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
