import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  
  if (code) {
    const supabase = createRouteHandlerClient({ cookies })
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (data?.user && !error) {
      // Check if this is a new user by checking if they have a profile
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('id', data.user.id)
        .single()
      
      // If no profile exists, this is a new user - redirect to form selection
      if (!profile || profileError) {
        return NextResponse.redirect(new URL('/form-select?new=true', request.url))
      }
      
      // Check if user has any cases - if not, might still need onboarding
      const { data: cases, error: casesError } = await supabase
        .from('cases')
        .select('id')
        .eq('user_id', data.user.id)
        .limit(1)
      
      // If existing user with no cases, redirect to form selection
      if (!casesError && (!cases || cases.length === 0)) {
        return NextResponse.redirect(new URL('/form-select?new=true', request.url))
      }
    }
  }

  // Default redirect (existing users with cases go to dashboard)
  const redirectTo = requestUrl.searchParams.get('redirectTo') || '/dashboard'
  return NextResponse.redirect(new URL(redirectTo, request.url))
}