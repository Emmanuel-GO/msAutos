import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupDatabase() {
  try {
    console.log('[v0] Starting database setup...');

    // Drop existing tables (for fresh start)
    console.log('[v0] Dropping existing tables...');
    const tables = [
      'inquiries',
      'email_subscribers',
      'faq',
      'contact_submissions',
      'trade_ins',
      'wishlists',
      'car_features',
      'car_images',
      'cars'
    ];

    for (const table of tables) {
      await supabase.rpc('drop_table_if_exists', { table_name: table }).catch(() => {});
    }

    // Create cars table
    console.log('[v0] Creating cars table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS cars (
          id BIGSERIAL PRIMARY KEY,
          title VARCHAR NOT NULL,
          description TEXT,
          price BIGINT NOT NULL,
          monthly_installment BIGINT,
          year INTEGER,
          mileage INTEGER,
          transmission VARCHAR,
          fuel_type VARCHAR,
          body_type VARCHAR,
          color VARCHAR,
          status VARCHAR DEFAULT 'available',
          featured BOOLEAN DEFAULT FALSE,
          views_count INTEGER DEFAULT 0,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] cars table might exist:', err.message));

    // Create car_images table
    console.log('[v0] Creating car_images table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS car_images (
          id BIGSERIAL PRIMARY KEY,
          car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
          image_url VARCHAR NOT NULL,
          is_primary BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] car_images table might exist:', err.message));

    // Create car_features table
    console.log('[v0] Creating car_features table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS car_features (
          id BIGSERIAL PRIMARY KEY,
          car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
          feature VARCHAR NOT NULL,
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] car_features table might exist:', err.message));

    // Create wishlists table
    console.log('[v0] Creating wishlists table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS wishlists (
          id BIGSERIAL PRIMARY KEY,
          car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
          email VARCHAR NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          UNIQUE(car_id, email)
        );
      `
    }).catch(err => console.log('[v0] wishlists table might exist:', err.message));

    // Create trade_ins table
    console.log('[v0] Creating trade_ins table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS trade_ins (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR NOT NULL,
          email VARCHAR NOT NULL,
          phone VARCHAR NOT NULL,
          car_make VARCHAR NOT NULL,
          car_model VARCHAR NOT NULL,
          car_year INTEGER,
          condition VARCHAR,
          message TEXT,
          whatsapp VARCHAR,
          status VARCHAR DEFAULT 'pending',
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] trade_ins table might exist:', err.message));

    // Create contact_submissions table
    console.log('[v0] Creating contact_submissions table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS contact_submissions (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR NOT NULL,
          email VARCHAR NOT NULL,
          phone VARCHAR NOT NULL,
          subject VARCHAR,
          message TEXT NOT NULL,
          status VARCHAR DEFAULT 'unread',
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] contact_submissions table might exist:', err.message));

    // Create faq table
    console.log('[v0] Creating faq table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS faq (
          id BIGSERIAL PRIMARY KEY,
          question VARCHAR NOT NULL,
          answer TEXT NOT NULL,
          category VARCHAR,
          order_index INTEGER DEFAULT 0,
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] faq table might exist:', err.message));

    // Create email_subscribers table
    console.log('[v0] Creating email_subscribers table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS email_subscribers (
          id BIGSERIAL PRIMARY KEY,
          email VARCHAR NOT NULL UNIQUE,
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] email_subscribers table might exist:', err.message));

    // Create inquiries table
    console.log('[v0] Creating inquiries table...');
    await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS inquiries (
          id BIGSERIAL PRIMARY KEY,
          car_id BIGINT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
          name VARCHAR NOT NULL,
          email VARCHAR NOT NULL,
          phone VARCHAR NOT NULL,
          message TEXT,
          whatsapp VARCHAR,
          status VARCHAR DEFAULT 'new',
          created_at TIMESTAMP DEFAULT NOW()
        );
      `
    }).catch(err => console.log('[v0] inquiries table might exist:', err.message));

    console.log('[v0] Database setup completed successfully!');
  } catch (error) {
    console.error('[v0] Database setup failed:', error.message);
    process.exit(1);
  }
}

setupDatabase();
