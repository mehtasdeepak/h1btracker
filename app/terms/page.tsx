"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Activity, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function TermsPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using H1BTracker.
            </p>
            <div className="mt-6 inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full">
              <span className="text-sm text-blue-800">Effective Date: January 1, 2024</span>
            </div>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                These Terms govern your use of H1BTracker ("Service"). By using our Service, you agree to these Terms.
              </p>
            </CardContent>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-8">
            {/* Section 1: Service Description */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Service Description</h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    H1BTracker provides visa case tracking, timeline predictions, and insights based on publicly
                    available data from USCIS.
                  </p>
                  <p>We are not affiliated with USCIS, the U.S. Government, or any immigration law firm.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 2: No Legal Advice */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. No Legal Advice</h2>
                <div className="space-y-4 text-gray-700">
                  <p>H1BTracker is an information service only.</p>
                  <p>We do not provide legal, immigration, or professional advice.</p>
                  <p>For legal advice, consult a licensed immigration attorney.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 3: User Responsibilities */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Responsibilities</h2>
                <div className="space-y-4 text-gray-700">
                  <p>You must provide accurate information.</p>
                  <p>You may not misuse the service (e.g., scraping, spamming, hacking).</p>
                  <p>You are responsible for maintaining the confidentiality of your account.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 4: Payment & Subscriptions */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Payment & Subscriptions</h2>
                <div className="space-y-4 text-gray-700">
                  <p>Pro features require a paid subscription, billed via Stripe.</p>
                  <p>All payments are final unless otherwise required by law.</p>
                  <p>Subscriptions automatically renew unless canceled before the next billing cycle.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 5: Limitation of Liability */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Limitation of Liability</h2>
                <div className="space-y-4 text-gray-700">
                  <p>H1BTracker makes no guarantees on the accuracy of predictions or USCIS processing timelines.</p>
                  <p>Our service is provided "as is" and "as available."</p>
                  <p>We are not liable for delays, errors, or outcomes of immigration cases.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 6: Termination */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Termination</h2>
                <div className="space-y-4 text-gray-700">
                  <p>We reserve the right to suspend or terminate accounts for misuse or violation of these Terms.</p>
                </div>
              </CardContent>
            </Card>

            {/* Section 7: Governing Law */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Governing Law</h2>
                <div className="space-y-4 text-gray-700">
                  <p>These Terms are governed by the laws of New Jersey, USA.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Section */}
          <Card className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Questions About These Terms?</h2>
              <p className="text-blue-800 mb-6 max-w-2xl mx-auto">
                If you have any questions about these Terms of Service, please contact our support team.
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
