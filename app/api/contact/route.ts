import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  const body = await request.json()

  const { name, email, phone, subject, message } = body

  if (!name || !email || !message) {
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
      .from('contact_submissions')
      .insert([
        {
          name,
          email,
          phone: phone || null,
          message,
        },
      ])
      .select()

    if (error) {
      throw error
    }

    return Response.json(
      { message: 'Contact form submitted successfully', data },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Contact form error:', error)
    return Response.json(
      { error: error.message || 'Failed to submit contact form' },
      { status: 500 }
    )
  }
}
