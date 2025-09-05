"use client"

import { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Crown, Lock } from 'lucide-react'
import Link from 'next/link'
import { canAccessFeature, isPro } from '@/lib/subscription'

interface FeatureGateProps {
  children: ReactNode
  feature: string
  userPlan: string | null
  fallback?: ReactNode
  showUpgrade?: boolean
  title?: string
  description?: string
}

export function FeatureGate({ 
  children, 
  feature, 
  userPlan, 
  fallback,
  showUpgrade = true,
  title,
  description 
}: FeatureGateProps) {
  const hasAccess = canAccessFeature(userPlan, feature)
  
  if (hasAccess) {
    return <>{children}</>
  }

  if (fallback) {
    return <>{fallback}</>
  }

  if (!showUpgrade) {
    return null
  }

  return (
    <Card className="border-2 border-dashed border-purple-300 bg-purple-50/30">
      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-3 w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
          <Crown className="h-8 w-8 text-purple-600" />
        </div>
        <CardTitle className="text-lg text-gray-900 flex items-center justify-center gap-2">
          <Lock className="h-4 w-4" />
          {title || 'Pro Feature'}
        </CardTitle>
        <p className="text-gray-600 text-sm">
          {description || 'Upgrade to Pro to unlock this feature'}
        </p>
      </CardHeader>
      <CardContent>
        <Link href="/pricing">
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            <Crown className="mr-2 h-4 w-4" />
            Upgrade to Pro
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

interface CaseCountGateProps {
  children: ReactNode
  currentCount: number
  userPlan: string | null
  maxCases: number
}

export function CaseCountGate({ children, currentCount, userPlan, maxCases }: CaseCountGateProps) {
  const canAdd = currentCount < maxCases
  const isProUser = isPro(userPlan)
  
  if (canAdd) {
    return <>{children}</>
  }

  return (
    <Card className="border-2 border-dashed border-purple-300 bg-purple-50/30">
      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-3 w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
          <Crown className="h-8 w-8 text-purple-600" />
        </div>
        <CardTitle className="text-lg text-gray-900 flex items-center justify-center gap-2">
          <Lock className="h-4 w-4" />
          Case Limit Reached
        </CardTitle>
        <p className="text-gray-600 text-sm">
          {isProUser 
            ? `You've reached the maximum of ${maxCases} cases for Pro plan`
            : `You've reached the maximum of ${maxCases} case${maxCases === 1 ? '' : 's'} for Basic plan`
          }
        </p>
      </CardHeader>
      <CardContent>
        {!isProUser ? (
          <Link href="/pricing">
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
              <Crown className="mr-2 h-4 w-4" />
              Upgrade to Pro - Track 5 Cases
            </Button>
          </Link>
        ) : (
          <p className="text-center text-sm text-gray-500">
            Contact support to increase your case limit
          </p>
        )}
      </CardContent>
    </Card>
  )
}