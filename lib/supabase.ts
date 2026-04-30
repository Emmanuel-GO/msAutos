import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Car = {
  id: string
  title: string
  slug: string
  brand: string
  model: string
  year: number
  price: number
  mileage?: number
  transmission?: string
  fuel_type?: string
  body_type?: string
  color?: string
  description?: string
  short_description?: string
  in_stock: boolean
  featured: boolean
  view_count: number
  created_at: string
  updated_at: string
}

export type CarImage = {
  id: string
  car_id: string
  image_url: string
  alt_text?: string
  is_primary: boolean
}

export type CarFeature = {
  id: string
  car_id: string
  feature: string
}

export type Inquiry = {
  id: string
  car_id: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  inquiry_type?: string
  message?: string
  status: string
  created_at: string
}

export type Wishlist = {
  id: string
  car_id: string
  user_email: string
  created_at: string
}
