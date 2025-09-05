import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

// Price IDs - Update these after creating products in Stripe
export const STRIPE_PRICES = {
  BASIC_MONTHLY: process.env.STRIPE_BASIC_MONTHLY_PRICE_ID!,
  BASIC_YEARLY: process.env.STRIPE_BASIC_YEARLY_PRICE_ID!,
  PRO_MONTHLY: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
  PRO_YEARLY: process.env.STRIPE_PRO_YEARLY_PRICE_ID!,
} as const

export type PlanType = 'basic' | 'pro'
export type BillingInterval = 'month' | 'year'

export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  price: number
  interval: BillingInterval
  stripeId: string
  features: string[]
  limits: {
    cases: number
    insights: 'basic' | 'advanced'
    notifications: 'email' | 'priority'
    support: 'community' | 'priority'
  }
}

export const SUBSCRIPTION_PLANS: Record<string, SubscriptionPlan> = {
  'basic-monthly': {
    id: 'basic-monthly',
    name: 'Basic',
    description: 'Perfect for tracking your first case',
    price: 500, // $5 in cents
    interval: 'month',
    stripeId: STRIPE_PRICES.BASIC_MONTHLY,
    features: [
      'Track 1 case',
      'Basic status updates',
      'Timeline predictions',
      'Email notifications',
      'Community access'
    ],
    limits: {
      cases: 1,
      insights: 'basic',
      notifications: 'email',
      support: 'community'
    }
  },
  'basic-yearly': {
    id: 'basic-yearly',
    name: 'Basic',
    description: 'Perfect for tracking your first case',
    price: 4500, // $45 in cents (25% savings)
    interval: 'year',
    stripeId: STRIPE_PRICES.BASIC_YEARLY,
    features: [
      'Track 1 case',
      'Basic status updates',
      'Timeline predictions',
      'Email notifications',
      'Community access'
    ],
    limits: {
      cases: 1,
      insights: 'basic',
      notifications: 'email',
      support: 'community'
    }
  },
  'pro-monthly': {
    id: 'pro-monthly',
    name: 'Pro',
    description: 'Advanced insights for serious applicants',
    price: 1500, // $15 in cents
    interval: 'month',
    stripeId: STRIPE_PRICES.PRO_MONTHLY,
    features: [
      'Track up to 5 cases',
      'Advanced AI predictions',
      'Queue position analysis',
      'Neighbor case comparisons',
      'RFE probability insights',
      'Priority notifications',
      'Export data & reports'
    ],
    limits: {
      cases: 5,
      insights: 'advanced',
      notifications: 'priority',
      support: 'priority'
    }
  },
  'pro-yearly': {
    id: 'pro-yearly',
    name: 'Pro',
    description: 'Advanced insights for serious applicants',
    price: 13500, // $135 in cents (25% savings)
    interval: 'year',
    stripeId: STRIPE_PRICES.PRO_YEARLY,
    features: [
      'Track up to 5 cases',
      'Advanced AI predictions',
      'Queue position analysis',
      'Neighbor case comparisons',
      'RFE probability insights',
      'Priority notifications',
      'Export data & reports'
    ],
    limits: {
      cases: 5,
      insights: 'advanced',
      notifications: 'priority',
      support: 'priority'
    }
  }
}