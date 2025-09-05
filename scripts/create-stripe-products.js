require('dotenv').config({ path: '.env.local' })
const Stripe = require('stripe')

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-11-20.acacia',
})

async function createProducts() {
  try {
    console.log('Creating Stripe products and prices...\n')

    // Create Basic product
    const basicProduct = await stripe.products.create({
      name: 'H1BTracker Basic',
      description: 'Track your immigration case with basic insights and updates',
      metadata: {
        plan: 'basic',
        cases_limit: '1',
        insights_level: 'basic'
      }
    })

    // Create Pro product  
    const proProduct = await stripe.products.create({
      name: 'H1BTracker Pro',
      description: 'Advanced case tracking with AI-powered insights and analytics',
      metadata: {
        plan: 'pro', 
        cases_limit: '5',
        insights_level: 'advanced'
      }
    })

    console.log('✅ Products created successfully!')
    console.log(`Basic Product ID: ${basicProduct.id}`)
    console.log(`Pro Product ID: ${proProduct.id}\n`)

    // Create prices for Basic plan
    const basicMonthlyPrice = await stripe.prices.create({
      product: basicProduct.id,
      unit_amount: 500, // $5.00
      currency: 'usd',
      recurring: {
        interval: 'month',
        trial_period_days: 7
      },
      metadata: {
        plan: 'basic',
        billing: 'monthly'
      }
    })

    const basicYearlyPrice = await stripe.prices.create({
      product: basicProduct.id,
      unit_amount: 4500, // $45.00 (25% savings)
      currency: 'usd',
      recurring: {
        interval: 'year',
        trial_period_days: 7
      },
      metadata: {
        plan: 'basic',
        billing: 'yearly'
      }
    })

    // Create prices for Pro plan
    const proMonthlyPrice = await stripe.prices.create({
      product: proProduct.id,
      unit_amount: 1500, // $15.00
      currency: 'usd',
      recurring: {
        interval: 'month',
        trial_period_days: 7
      },
      metadata: {
        plan: 'pro',
        billing: 'monthly'
      }
    })

    const proYearlyPrice = await stripe.prices.create({
      product: proProduct.id,
      unit_amount: 13500, // $135.00 (25% savings)
      currency: 'usd',
      recurring: {
        interval: 'year',
        trial_period_days: 7
      },
      metadata: {
        plan: 'pro',
        billing: 'yearly'
      }
    })

    console.log('✅ Prices created successfully!')
    console.log('\n📋 Add these to your .env.local file:')
    console.log(`STRIPE_BASIC_MONTHLY_PRICE_ID=${basicMonthlyPrice.id}`)
    console.log(`STRIPE_BASIC_YEARLY_PRICE_ID=${basicYearlyPrice.id}`)
    console.log(`STRIPE_PRO_MONTHLY_PRICE_ID=${proMonthlyPrice.id}`)
    console.log(`STRIPE_PRO_YEARLY_PRICE_ID=${proYearlyPrice.id}`)
    
    console.log('\n🎉 Stripe setup complete!')
    console.log('Next steps:')
    console.log('1. Add the price IDs to your .env.local file')
    console.log('2. Test the checkout flow')
    console.log('3. Set up webhooks for subscription management')

  } catch (error) {
    console.error('❌ Error creating Stripe products:', error.message)
  }
}

createProducts()