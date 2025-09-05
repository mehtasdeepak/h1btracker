import { createSupabaseServerClient } from '@/lib/supabase'
import { stripe } from '@/lib/stripe'
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = await createSupabaseServerClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session, supabase)
        break
        
      case 'invoice.payment_succeeded':
        await handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice, supabase)
        break
        
      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice, supabase)
        break
        
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription, supabase)
        break
        
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription, supabase)
        break
        
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Error processing webhook:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session, supabase: any) {
  console.log('Processing checkout.session.completed:', session.id)
  
  const customerId = session.customer as string
  const supabaseUserId = session.metadata?.supabase_user_id
  
  if (!supabaseUserId) {
    console.error('No supabase_user_id in session metadata')
    return
  }

  // Get the subscription
  const subscription = await stripe.subscriptions.retrieve(session.subscription as string)
  
  // Update user profile with subscription details
  const { error } = await supabase
    .from('user_profiles')
    .update({
      stripe_customer_id: customerId,
      stripe_subscription_id: subscription.id,
      subscription_status: mapStripeStatusToApp(subscription.status),
      subscription_plan: session.metadata?.plan_name || 'basic',
      subscription_current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      subscription_current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', supabaseUserId)

  if (error) {
    console.error('Error updating user profile:', error)
  } else {
    console.log(`Subscription activated for user ${supabaseUserId}`)
  }
}

async function handleInvoicePaymentSucceeded(invoice: Stripe.Invoice, supabase: any) {
  console.log('Processing invoice.payment_succeeded:', invoice.id)
  
  if (!invoice.subscription) return
  
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string)
  const supabaseUserId = subscription.metadata?.supabase_user_id
  
  if (!supabaseUserId) {
    console.error('No supabase_user_id in subscription metadata')
    return
  }

  // Update subscription status and period
  const { error } = await supabase
    .from('user_profiles')
    .update({
      subscription_status: mapStripeStatusToApp(subscription.status),
      subscription_current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      subscription_current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', supabaseUserId)

  if (error) {
    console.error('Error updating subscription after payment:', error)
  } else {
    console.log(`Payment succeeded for user ${supabaseUserId}`)
  }
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice, supabase: any) {
  console.log('Processing invoice.payment_failed:', invoice.id)
  
  if (!invoice.subscription) return
  
  const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string)
  const supabaseUserId = subscription.metadata?.supabase_user_id
  
  if (!supabaseUserId) {
    console.error('No supabase_user_id in subscription metadata')
    return
  }

  // Mark subscription as past_due or unpaid based on Stripe status
  const { error } = await supabase
    .from('user_profiles')
    .update({
      subscription_status: mapStripeStatusToApp(subscription.status),
      updated_at: new Date().toISOString()
    })
    .eq('id', supabaseUserId)

  if (error) {
    console.error('Error updating subscription after failed payment:', error)
  } else {
    console.log(`Payment failed for user ${supabaseUserId}`)
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription, supabase: any) {
  console.log('Processing customer.subscription.updated:', subscription.id)
  
  const supabaseUserId = subscription.metadata?.supabase_user_id
  
  if (!supabaseUserId) {
    console.error('No supabase_user_id in subscription metadata')
    return
  }

  // Update subscription details
  const { error } = await supabase
    .from('user_profiles')
    .update({
      subscription_status: mapStripeStatusToApp(subscription.status),
      subscription_plan: subscription.metadata?.plan_name || 'basic',
      subscription_current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
      subscription_current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', supabaseUserId)

  if (error) {
    console.error('Error updating subscription:', error)
  } else {
    console.log(`Subscription updated for user ${supabaseUserId}`)
  }
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription, supabase: any) {
  console.log('Processing customer.subscription.deleted:', subscription.id)
  
  const supabaseUserId = subscription.metadata?.supabase_user_id
  
  if (!supabaseUserId) {
    console.error('No supabase_user_id in subscription metadata')
    return
  }

  // Reset user to basic plan
  const { error } = await supabase
    .from('user_profiles')
    .update({
      subscription_status: null,
      subscription_plan: null,
      stripe_subscription_id: null,
      subscription_current_period_start: null,
      subscription_current_period_end: null,
      updated_at: new Date().toISOString()
    })
    .eq('id', supabaseUserId)

  if (error) {
    console.error('Error canceling subscription:', error)
  } else {
    console.log(`Subscription canceled for user ${supabaseUserId}`)
  }
}

function mapStripeStatusToApp(stripeStatus: string): string {
  switch (stripeStatus) {
    case 'active':
      return 'active'
    case 'trialing':
      return 'trial'
    case 'past_due':
    case 'unpaid':
      return 'past_due'
    case 'canceled':
    case 'incomplete_expired':
      return 'canceled'
    case 'incomplete':
      return 'incomplete'
    default:
      return 'inactive'
  }
}