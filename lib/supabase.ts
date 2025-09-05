import { createClient } from '@supabase/supabase-js'
import { createBrowserClient, createServerClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Browser client for client components
export function createSupabaseBrowserClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

// Server client for server components
export async function createSupabaseServerClient() {
  const { cookies } = await import('next/headers')
  const cookieStore = await cookies()
  
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        } catch {
          // The `setAll` method was called from a Server Component.
          // This can be ignored if you have middleware refreshing
          // user sessions.
        }
      },
    },
  })
}

export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          subscription_plan: string
          subscription_status: string
          stripe_customer_id: string | null
          notification_preferences: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          phone?: string | null
          subscription_plan?: string
          subscription_status?: string
          stripe_customer_id?: string | null
          notification_preferences?: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          phone?: string | null
          subscription_plan?: string
          subscription_status?: string
          stripe_customer_id?: string | null
          notification_preferences?: any
          created_at?: string
          updated_at?: string
        }
      }
      cases: {
        Row: {
          id: string
          user_id: string
          receipt_number: string
          form_type: string
          case_type: string | null
          service_center: string
          current_status: string | null
          priority_date: string | null
          filed_date: string | null
          received_date: string | null
          is_premium: boolean
          attorney_representation: boolean
          case_description: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          receipt_number: string
          form_type: string
          case_type?: string | null
          service_center: string
          current_status?: string | null
          priority_date?: string | null
          filed_date?: string | null
          received_date?: string | null
          is_premium?: boolean
          attorney_representation?: boolean
          case_description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          receipt_number?: string
          form_type?: string
          case_type?: string | null
          service_center?: string
          current_status?: string | null
          priority_date?: string | null
          filed_date?: string | null
          received_date?: string | null
          is_premium?: boolean
          attorney_representation?: boolean
          case_description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}