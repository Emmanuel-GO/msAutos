import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

const sampleCars = [
  {
    brand: 'BMW',
    model: 'X5',
    year: 2022,
    price: 18500000,
    mileage: 25000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'SUV',
    color: 'Black',
    title: '2022 BMW X5 Premium',
    slug: '2022-bmw-x5-premium',
    description: 'Luxury SUV with premium features',
  },
  {
    brand: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    price: 16000000,
    mileage: 8000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'Sedan',
    color: 'Silver',
    title: '2023 Mercedes-Benz C-Class',
    slug: '2023-mercedes-c-class',
    description: 'Elegant sedan with advanced technology',
  },
  {
    brand: 'Toyota',
    model: 'Highlander',
    year: 2021,
    price: 12000000,
    mileage: 45000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'SUV',
    color: 'White',
    title: '2021 Toyota Highlander',
    slug: '2021-toyota-highlander',
    description: 'Reliable family SUV',
  },
  {
    brand: 'Honda',
    model: 'Accord',
    year: 2022,
    price: 9500000,
    mileage: 32000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'Sedan',
    color: 'Blue',
    title: '2022 Honda Accord',
    slug: '2022-honda-accord',
    description: 'Dependable sedan with modern features',
  },
  {
    brand: 'Lexus',
    model: 'RX 350',
    year: 2023,
    price: 22000000,
    mileage: 5000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'SUV',
    color: 'Pearl White',
    title: '2023 Lexus RX 350',
    slug: '2023-lexus-rx-350',
    description: 'Premium luxury SUV',
  },
  {
    brand: 'Audi',
    model: 'A4',
    year: 2022,
    price: 15000000,
    mileage: 28000,
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    body_type: 'Sedan',
    color: 'Metallic Gray',
    title: '2022 Audi A4',
    slug: '2022-audi-a4',
    description: 'German engineering at its finest',
  },
]

export async function POST() {
  try {
    // Clear existing cars
    await supabase.from('cars').delete().neq('id', '')

    // Insert sample cars
    const { data, error } = await supabase
      .from('cars')
      .insert(sampleCars)
      .select()

    if (error) throw error

    return NextResponse.json({
      success: true,
      message: `Seeded ${data?.length || 0} cars`,
      cars: data,
    })
  } catch (error) {
    console.error('Seeding error:', error)
    return NextResponse.json(
      { error: 'Failed to seed database', details: String(error) },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'POST to this endpoint to seed sample car data',
  })
}
