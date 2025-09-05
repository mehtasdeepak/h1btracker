"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF7]">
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

            {/* Back Button */}
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <div className="mt-6 text-sm text-gray-500">Effective Date: January 1, 2024</div>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                H1BTracker ("we," "our," or "us") values your privacy. This Privacy Policy explains how we collect, use,
                and protect your information when you use our service to track your immigration case status and connect
                with our community.
              </p>
            </CardContent>
          </Card>

          {/* Privacy Sections */}
          <div className="space-y-8">
            {/* Section 1: Information We Collect */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Information We Collect</h2>
                <p className="text-gray-600 mb-6">
                  We collect only the information necessary to provide our services effectively.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Account Information</h3>
                    <p className="text-gray-700">
                      When you sign up, we collect your email address and encrypted password to create and secure your
                      account.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Case Information</h3>
                    <p className="text-gray-700">
                      Users may submit USCIS receipt numbers, filing dates, and case details to enable tracking and
                      personalized predictions.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Payment Information</h3>
                    <p className="text-gray-700">
                      If you upgrade to a paid plan, payments are processed securely by Stripe. We do not store your
                      credit card details on our servers.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Usage Data</h3>
                    <p className="text-gray-700">
                      We collect minimal analytics data (e.g., page views, clicks, feature usage) to improve the service
                      and user experience.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Section 2: How We Use Your Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">2. How We Use Your Information</h2>
                <p className="text-gray-600 mb-6">
                  Your information helps us provide accurate tracking and personalized insights.
                </p>

                <div className="space-y-4">
                  <p className="text-gray-700">
                    • Provide visa case tracking and predictions based on publicly available USCIS data
                  </p>
                  <p className="text-gray-700">Send case status updates, alerts, and important service emails</p>
                  <p className="text-gray-700">Process payments for Pro subscriptions securely</p>
                  <p className="text-gray-700">Improve and personalize your user experience</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 3: Data Security */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Data Security</h2>
                <p className="text-gray-600 mb-6">
                  We implement industry-standard security measures to protect your information.
                </p>

                <div className="space-y-4">
                  <p className="text-gray-700">
                    We use Supabase with end-to-end encryption for authentication and secure data storage
                  </p>
                  <p className="text-gray-700">Stripe handles all payment data securely with PCI DSS compliance</p>
                  <p className="text-gray-700">
                    While we implement strong safeguards, no system is 100% secure. We continuously monitor and update
                    our security practices
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 4: Data Sharing */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Data Sharing</h2>
                <p className="text-gray-600 mb-6">
                  Your privacy is paramount. We have strict policies about data sharing.
                </p>

                <div className="space-y-4">
                  <p className="text-gray-700 font-semibold">We do not sell, rent, or trade your personal data</p>
                  <p className="text-gray-700">
                    We may share limited information only when required by law or to protect our rights and the safety
                    of our users
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 5: User Choices */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. User Choices</h2>
                <p className="text-gray-600 mb-6">You have full control over your data and account.</p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Account Deletion</h3>
                    <p className="text-gray-700">
                      You may delete your account and all associated data at any time from your dashboard settings.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Communication Preferences</h3>
                    <p className="text-gray-700">
                      You can unsubscribe from non-essential communications while keeping important case updates.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Section 6: Children's Privacy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Children's Privacy</h2>
                <p className="text-gray-600 mb-6">
                  Our service is designed for adults navigating the immigration process.
                </p>

                <p className="text-gray-700">
                  Our service is not intended for individuals under 18 years of age. We do not knowingly collect
                  personal information from children.
                </p>
              </CardContent>
            </Card>

            {/* Section 7: Updates to This Policy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Updates to This Policy</h2>
                <p className="text-gray-600 mb-6">We may update this policy as our service evolves.</p>

                <div className="space-y-4">
                  <p className="text-gray-700">
                    We may update this Privacy Policy from time to time to reflect changes in our practices or for legal
                    reasons.
                  </p>
                  <p className="text-gray-700">
                    Continued use of our service after any changes means you accept the updated policy.
                  </p>
                  <p className="text-gray-700">
                    We will notify users of significant changes via email or through our service.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Section */}
          <Card className="mt-12">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About Your Privacy?</h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                If you have any questions about this Privacy Policy or how we handle your data, we're here to help and
                provide transparency.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700">Contact Support</Button>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center mt-8 text-sm text-gray-500">
            <p>Last updated: January 1, 2024</p>
            <p className="mt-2">© 2024 H1BTracker. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
