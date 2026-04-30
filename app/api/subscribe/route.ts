import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  const { email } = await request.json()

  if (!email || !email.includes('@')) {
    return Response.json({ error: 'Valid email is required' }, { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return Response.json({ error: 'Supabase not configured' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey)

  try {
    const { data, error } = await supabase
      .from('email_subscribers')
      .insert([{ email, subscribed_at: new Date().toISOString() }])
      .select()

    if (error) {
      // If it's a unique constraint error, that's okay (user already subscribed)
      if (error.code === '23505') {
        return Response.json(
          { message: 'Email already subscribed' },
          { status: 200 }
        )
      }
      throw error
    }

    return Response.json(
      { message: 'Successfully subscribed', data },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Subscribe error:', error)
    return Response.json(
      { error: error.message || 'Failed to subscribe' },
      { status: 500 }
    )
  }
}
