import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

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
    description: 'Luxury SUV with premium features. Premium leather interior, panoramic sunroof, all-wheel drive.',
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
    description: 'Elegant sedan with advanced technology. Premium materials, smooth performance.',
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
    description: 'Reliable family SUV. Spacious interior, excellent fuel economy.',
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
    description: 'Dependable sedan with modern features. Comfortable ride, reliable performance.',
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
    description: 'Premium luxury SUV. Sophisticated design, cutting-edge technology.',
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
    description: 'German engineering at its finest. Sleek design, powerful engine.',
  },
]

async function seedDatabase() {
  console.log('Starting database seeding...')

  try {
    // Clear existing cars (optional)
    console.log('Clearing existing cars...')
    await supabase.from('cars').delete().neq('id', '')

    // Insert sample cars
    console.log('Inserting sample cars...')
    const { data, error } = await supabase
      .from('cars')
      .insert(sampleCars)
      .select()

    if (error) {
      console.error('Error inserting cars:', error)
      process.exit(1)
    }

    console.log(`✅ Successfully seeded ${data.length} cars`)
    console.log('Database seeding completed!')
  } catch (error) {
    console.error('Seeding failed:', error)
    process.exit(1)
  }
}

seedDatabase()
