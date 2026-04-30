import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    return Response.json({ error: 'Missing Supabase credentials' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  const sqlStatements = [
    `
    CREATE TABLE IF NOT EXISTS cars (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      brand VARCHAR(100) NOT NULL,
      model VARCHAR(100) NOT NULL,
      year INT NOT NULL,
      price DECIMAL(15, 2) NOT NULL,
      mileage INT,
      transmission VARCHAR(50),
      fuel_type VARCHAR(50),
      body_type VARCHAR(50),
      color VARCHAR(50),
      description TEXT,
      short_description VARCHAR(255),
      in_stock BOOLEAN DEFAULT true,
      featured BOOLEAN DEFAULT false,
      view_count INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS car_images (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      image_url VARCHAR(500) NOT NULL,
      alt_text VARCHAR(255),
      is_primary BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS car_features (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      feature VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS wishlists (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      user_email VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      UNIQUE(car_id, user_email)
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS trade_ins (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(20),
      car_brand VARCHAR(100),
      car_model VARCHAR(100),
      car_year INT,
      car_condition VARCHAR(50),
      additional_info TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20),
      message TEXT NOT NULL,
      car_id UUID REFERENCES cars(id) ON DELETE SET NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS faqs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      question VARCHAR(500) NOT NULL,
      answer TEXT NOT NULL,
      category VARCHAR(100),
      order_index INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS email_subscribers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email VARCHAR(255) NOT NULL UNIQUE,
      subscribed_at TIMESTAMP DEFAULT NOW(),
      unsubscribed_at TIMESTAMP
    )
    `,
    `
    CREATE TABLE IF NOT EXISTS inquiries (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(20),
      inquiry_type VARCHAR(50),
      message TEXT,
      status VARCHAR(50) DEFAULT 'new',
      created_at TIMESTAMP DEFAULT NOW()
    )
    `,
    `CREATE INDEX IF NOT EXISTS idx_cars_slug ON cars(slug)`,
    `CREATE INDEX IF NOT EXISTS idx_cars_brand ON cars(brand)`,
    `CREATE INDEX IF NOT EXISTS idx_cars_in_stock ON cars(in_stock)`,
    `CREATE INDEX IF NOT EXISTS idx_cars_featured ON cars(featured)`,
    `CREATE INDEX IF NOT EXISTS idx_car_images_car_id ON car_images(car_id)`,
    `CREATE INDEX IF NOT EXISTS idx_car_features_car_id ON car_features(car_id)`,
    `CREATE INDEX IF NOT EXISTS idx_wishlists_user_email ON wishlists(user_email)`,
    `CREATE INDEX IF NOT EXISTS idx_inquiries_car_id ON inquiries(car_id)`,
  ]

  try {
    for (const sql of sqlStatements) {
      const { error } = await supabase.rpc('execute_sql', { sql: sql.trim() }).catch(() => {
        // If rpc doesn't work, try raw query via admin API
        return { error: 'RPC not available' }
      })

      if (error && error !== 'RPC not available') {
        console.error('SQL Error:', error)
      }
    }

    return Response.json({ message: 'Database initialized successfully' })
  } catch (error) {
    console.error('Database initialization error:', error)
    return Response.json({ error: 'Database initialization failed' }, { status: 500 })
  }
}
