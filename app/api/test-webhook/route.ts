import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const headers = Object.fromEntries(req.headers.entries())
    
    console.log('🎯 WEBHOOK TEST - Received webhook call:')
    console.log('Headers:', JSON.stringify(headers, null, 2))
    console.log('Body length:', body.length)
    console.log('Stripe-Signature present:', !!headers['stripe-signature'])
    
    // Parse the body if it's JSON
    try {
      const data = JSON.parse(body)
      console.log('Event type:', data.type)
      console.log('Event ID:', data.id)
      if (data.data?.object) {
        console.log('Object type:', data.data.object.object)
        if (data.data.object.metadata) {
          console.log('Metadata:', data.data.object.metadata)
        }
      }
    } catch (e) {
      console.log('Body (raw):', body.substring(0, 200) + '...')
    }
    
    return NextResponse.json({ 
      received: true, 
      timestamp: new Date().toISOString(),
      message: 'Webhook test endpoint received the call'
    })
    
  } catch (error) {
    console.error('❌ Webhook test error:', error)
    return NextResponse.json({ error: 'Test webhook failed' }, { status: 500 })
  }
}