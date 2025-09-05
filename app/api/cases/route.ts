import { createSupabaseServerClient } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { receipt_number, form_type, case_type, filing_date, case_nickname, service_center } = body

    // Validate required fields
    if (!receipt_number || !form_type) {
      return NextResponse.json({ error: 'Receipt number and form type are required' }, { status: 400 })
    }

    // Validate receipt number format
    const receiptRegex = /^(MSC|EAC|NBC|WAC|LIN|SRC|TSC|VSC|CSC|IOE|YSC|PSC)[0-9]{10}$/
    if (!receiptRegex.test(receipt_number)) {
      return NextResponse.json({ error: 'Invalid receipt number format' }, { status: 400 })
    }

    // Extract service center from receipt number if not provided
    const detectedServiceCenter = service_center || receipt_number.substring(0, 3)

    // Check if case already exists for this user
    const { data: existingCase } = await supabase
      .from('cases')
      .select('id')
      .eq('receipt_number', receipt_number)
      .eq('user_id', user.id)
      .single()

    if (existingCase) {
      return NextResponse.json({ error: 'Case already exists' }, { status: 409 })
    }

    // Create case record
    const { data: newCase, error: insertError } = await supabase
      .from('cases')
      .insert({
        user_id: user.id,
        receipt_number: receipt_number.toUpperCase(),
        form_type,
        case_type,
        service_center: detectedServiceCenter,
        filed_date: filing_date || null,
        case_description: case_nickname || null,
        current_status: 'Case Was Received', // Default initial status
        is_active: true
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating case:', insertError)
      return NextResponse.json({ error: 'Failed to create case' }, { status: 500 })
    }

    // Create initial case history entry
    await supabase
      .from('case_history')
      .insert({
        case_id: newCase.id,
        status: 'Case Was Received',
        status_date: new Date().toISOString().split('T')[0],
        description: 'Case was received and assigned a receipt number',
        source: 'SYSTEM'
      })

    // Create initial predictions (placeholder)
    await supabase
      .from('predictions')
      .insert({
        case_id: newCase.id,
        prediction_type: 'TIMELINE',
        confidence_score: 0.75,
        model_version: 'v1.0'
      })

    return NextResponse.json({ case: newCase }, { status: 201 })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user's cases with related data
    const { data: cases, error } = await supabase
      .from('cases')
      .select(`
        *,
        case_history (
          id,
          status,
          status_date,
          description,
          source,
          created_at
        ),
        predictions (
          id,
          prediction_type,
          predicted_date,
          confidence_score,
          probability_percentage,
          queue_position,
          total_queue_size,
          created_at
        )
      `)
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching cases:', error)
      return NextResponse.json({ error: 'Failed to fetch cases' }, { status: 500 })
    }

    return NextResponse.json({ cases }, { status: 200 })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}