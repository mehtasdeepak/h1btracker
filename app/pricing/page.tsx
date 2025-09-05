"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { CheckCircle, ArrowLeft, Loader2, Zap, Crown } from "lucide-react"
import Link from "next/link"
import { loadStripe } from '@stripe/stripe-js'
import { useSearchParams } from 'next/navigation'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function PricingPage() {
  const searchParams = useSearchParams()
  const isNewUser = searchParams.get('new') === 'true'
  const caseId = searchParams.get('case')
  
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month')
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Perfect for tracking your first case',
      icon: Zap,
      color: 'blue',
      popular: false,
      prices: {
        month: { amount: 5, priceId: 'price_1S3FTUPIfNvCZZno0gSfyc6B' },
        year: { amount: 45, priceId: 'price_1S3FTVPIfNvCZZno638XncUI', savings: '25%' }
      },
      features: [
        'Track 1 immigration case',
        'Basic status updates',
        'Timeline predictions',
        'Email notifications',
        'Community access',
        '7-day free trial'
      ],
      limitations: [
        'Limited to basic insights',
        'Standard support'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      description: 'Advanced insights for serious applicants',
      icon: Crown,
      color: 'purple',
      popular: true,
      prices: {
        month: { amount: 15, priceId: 'price_1S3FTVPIfNvCZZnoyCA2XpmU' },
        year: { amount: 135, priceId: 'price_1S3FTVPIfNvCZZnoopg2NelH', savings: '25%' }
      },
      features: [
        'Track up to 5 cases',
        'Advanced AI predictions',
        'Queue position analysis',
        'Neighbor case comparisons',
        'RFE probability insights',
        'Priority email/SMS notifications',
        'Export data & reports',
        '7-day free trial'
      ],
      limitations: []
    }
  ]

  const handleSubscribe = async (plan: typeof plans[0]) => {
    setLoadingPlan(plan.id)
    
    try {
      const priceId = plan.prices[billingInterval].priceId
      
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId,
          planName: plan.name.toLowerCase(),
          billingInterval,
        }),
      })

      const { sessionId, error } = await response.json()

      if (error) {
        throw new Error(error)
      }

      const stripe = await stripePromise
      if (stripe) {
        const { error } = await stripe.redirectToCheckout({ sessionId })
        if (error) {
          throw new Error(error.message)
        }
      }
    } catch (error) {
      console.error('Error creating checkout session:', error)
      alert('Failed to start checkout. Please try again.')
    } finally {
      setLoadingPlan(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7] flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/dashboard" className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Welcome Message for New Users */}
          {isNewUser && (
            <div className="text-center mb-8">
              <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 max-w-3xl mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
                  <h2 className="text-2xl font-bold text-green-900">Great! Your case has been added</h2>
                </div>
                <p className="text-green-800">
                  Now choose a plan to start tracking your immigration case with AI-powered insights and predictions.
                  {caseId && " Your case is ready for monitoring!"}
                </p>
              </div>
            </div>
          )}

          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {isNewUser ? "Choose Your Plan" : "Choose Your Plan"}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {isNewUser 
                ? "Get started with AI-powered case tracking and predictions. All plans include a 7-day free trial."
                : "Start tracking your immigration case with advanced insights and predictions. All plans include a 7-day free trial."
              }
            </p>
          </div>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4 bg-white rounded-2xl p-2 border border-gray-200">
              <span className={`px-4 py-2 text-sm font-medium ${billingInterval === 'month' ? 'text-gray-900' : 'text-gray-500'}`}>
                Monthly
              </span>
              <Switch
                checked={billingInterval === 'year'}
                onCheckedChange={(checked) => setBillingInterval(checked ? 'year' : 'month')}
                className="data-[state=checked]:bg-green-500"
              />
              <span className={`px-4 py-2 text-sm font-medium flex items-center space-x-2 ${billingInterval === 'year' ? 'text-gray-900' : 'text-gray-500'}`}>
                <span>Yearly</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                  Save 25%
                </Badge>
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative border-2 transition-all duration-300 hover:shadow-lg ${
                  plan.popular ? 'border-purple-500 shadow-lg' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-600 text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-6">
                  <div className="flex items-center justify-center mb-4">
                    <div className={`w-16 h-16 bg-${plan.color}-100 rounded-2xl flex items-center justify-center`}>
                      <plan.icon className={`h-8 w-8 text-${plan.color}-600`} />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <p className="text-gray-600 mt-2">{plan.description}</p>
                  
                  <div className="mt-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-gray-900">
                        ${plan.prices[billingInterval].amount}
                      </span>
                      <span className="text-gray-500 ml-2">
                        /{billingInterval === 'year' ? 'year' : 'month'}
                      </span>
                    </div>
                    {billingInterval === 'year' && plan.prices.year.savings && (
                      <p className="text-green-600 text-sm font-medium mt-1">
                        Save {plan.prices.year.savings} vs monthly
                      </p>
                    )}
                    <p className="text-gray-500 text-sm mt-2">7-day free trial included</p>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={() => handleSubscribe(plan)}
                    disabled={loadingPlan === plan.id}
                    className={`w-full ${
                      plan.color === 'purple' 
                        ? 'bg-purple-600 hover:bg-purple-700' 
                        : 'bg-blue-600 hover:bg-blue-700'
                    } text-white py-3 text-lg font-semibold`}
                  >
                    {loadingPlan === plan.id ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>Start 7-Day Free Trial</>
                    )}
                  </Button>
                  
                  <p className="text-xs text-gray-500 text-center mt-3">
                    Cancel anytime during your trial. No charges until trial ends.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">How does the free trial work?</h3>
                  <p className="text-gray-600 text-sm">
                    Get full access to all features for 7 days. We'll require your payment method upfront, 
                    but you won't be charged until your trial ends. Cancel anytime during the trial.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Can I upgrade or downgrade my plan?</h3>
                  <p className="text-gray-600 text-sm">
                    Yes! Plan changes take effect at the end of your current billing cycle. 
                    You can upgrade or downgrade through your account settings.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">What happens if my payment fails?</h3>
                  <p className="text-gray-600 text-sm">
                    You'll have a 7-day grace period to update your payment method. 
                    We'll send email reminders to help you maintain uninterrupted service.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Do you offer refunds?</h3>
                  <p className="text-gray-600 text-sm">
                    Yes! If you're not satisfied within the first 30 days, contact us for a full refund. 
                    The free trial gives you risk-free access to test all features.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
