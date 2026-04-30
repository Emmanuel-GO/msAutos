import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  const body = await request.json()

  const { customerName, customerEmail, customerPhone, carBrand, carModel, carYear, carCondition, additionalInfo } = body

  if (!customerName || !customerEmail || !carBrand) {
    return Response.json(
      { error: 'Missing required fields' },
      { status: 400 }
    )
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return Response.json({ error: 'Supabase not configured' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey)

  try {
    const { data, error } = await supabase
      .from('trade_ins')
      .insert([
        {
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone || null,
          car_brand: carBrand,
          car_model: carModel || null,
          car_year: carYear ? parseInt(carYear) : null,
          car_condition: carCondition || null,
          additional_info: additionalInfo || null,
        },
      ])
      .select()

    if (error) {
      throw error
    }

    return Response.json(
      { message: 'Trade-in request submitted successfully', data },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Trade-in error:', error)
    return Response.json(
      { error: error.message || 'Failed to submit trade-in request' },
      { status: 500 }
    )
  }
}
