export interface SubscriptionPlan {
  id: 'basic' | 'pro' | null
  name: string
  maxCases: number
  features: string[]
}

export const SUBSCRIPTION_PLANS: Record<string, SubscriptionPlan> = {
  basic: {
    id: 'basic',
    name: 'Basic',
    maxCases: 1,
    features: [
      'Track 1 immigration case',
      'Basic status updates', 
      'Timeline predictions',
      'Email notifications',
      'Community access'
    ]
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    maxCases: 5,
    features: [
      'Track up to 5 cases',
      'Advanced AI predictions',
      'Queue position analysis', 
      'Neighbor case comparisons',
      'RFE probability insights',
      'Priority email/SMS notifications',
      'Export data & reports'
    ]
  }
}

export function canAccessFeature(userPlan: string | null, feature: string): boolean {
  if (!userPlan || userPlan === 'trial') return true // Trial users get full access
  
  const plan = SUBSCRIPTION_PLANS[userPlan]
  if (!plan) return false
  
  return plan.features.includes(feature)
}

export function canAddCase(userPlan: string | null, currentCaseCount: number): boolean {
  if (userPlan === 'trial') return currentCaseCount < 5 // Trial users get pro limits
  if (userPlan === 'pro') return currentCaseCount < 5
  if (userPlan === 'basic') return currentCaseCount < 1
  
  // For new users with no plan, allow 1 case to get started
  return currentCaseCount < 1
}

export function getMaxCases(userPlan: string | null): number {
  if (userPlan === 'trial') return 5 // Trial users get pro limits
  if (userPlan === 'pro') return 5
  if (userPlan === 'basic') return 1
  
  // For new users with no plan, allow 1 case to get started
  return 1
}

export function isPro(userPlan: string | null): boolean {
  return userPlan === 'pro' || userPlan === 'trial'
}

// Helper function to determine effective plan from user profile
export function getEffectivePlan(userProfile: any): string | null {
  if (!userProfile) return null
  
  // If user has trial status, they get pro features
  if (userProfile.subscription_status === 'trial') return 'trial'
  
  // If subscription is active, use their plan
  if (userProfile.subscription_status === 'active') {
    return userProfile.subscription_plan || 'basic'
  }
  
  // If no active subscription, treat as basic (free tier)
  return 'basic'
}