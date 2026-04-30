-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Cars table
CREATE TABLE IF NOT EXISTS cars (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(15, 2) NOT NULL,
  year INTEGER NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  mileage INTEGER,
  transmission TEXT,
  fuel_type TEXT,
  body_type TEXT,
  color TEXT,
  seats INTEGER,
  stock_count INTEGER DEFAULT 1,
  status TEXT DEFAULT 'available',
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Car Images table
CREATE TABLE IF NOT EXISTS car_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Car Features table
CREATE TABLE IF NOT EXISTS car_features (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  feature_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Wishlist table
CREATE TABLE IF NOT EXISTS wishlists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_email TEXT NOT NULL,
  car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_email, car_id)
);

-- Trade-In Requests table
CREATE TABLE IF NOT EXISTS trade_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  car_make TEXT NOT NULL,
  car_model TEXT NOT NULL,
  car_year INTEGER NOT NULL,
  car_mileage INTEGER,
  car_condition TEXT,
  interested_car_id UUID REFERENCES cars(id) ON DELETE SET NULL,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact Submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- FAQ table
CREATE TABLE IF NOT EXISTS faq (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email Subscribers table
CREATE TABLE IF NOT EXISTS email_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  subscribed BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Car Views/Analytics table
CREATE TABLE IF NOT EXISTS car_views (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  view_count INTEGER DEFAULT 0,
  last_viewed TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  inquiry_type TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_cars_status ON cars(status);
CREATE INDEX IF NOT EXISTS idx_cars_featured ON cars(featured);
CREATE INDEX IF NOT EXISTS idx_car_images_car_id ON car_images(car_id);
CREATE INDEX IF NOT EXISTS idx_wishlists_user_email ON wishlists(user_email);
CREATE INDEX IF NOT EXISTS idx_car_views_car_id ON car_views(car_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_car_id ON inquiries(car_id);

-- Sample data for testing
INSERT INTO cars (title, description, price, year, make, model, mileage, transmission, fuel_type, body_type, color, seats, stock_count, status, featured)
VALUES 
  ('Luxury Mercedes-Benz C-Class 2023', 'Premium sedan with full features, excellent condition', 45000000, 2023, 'Mercedes-Benz', 'C-Class', 5000, 'Automatic', 'Petrol', 'Sedan', 'Black', 5, 1, 'available', true),
  ('Toyota Camry 2022', 'Reliable and fuel-efficient sedan', 28000000, 2022, 'Toyota', 'Camry', 12000, 'Automatic', 'Petrol', 'Sedan', 'Silver', 5, 1, 'available', true),
  ('BMW X5 2023', 'Luxury SUV with advanced features', 52000000, 2023, 'BMW', 'X5', 8000, 'Automatic', 'Petrol', 'SUV', 'White', 7, 1, 'available', false),
  ('Honda Civic 2021', 'Compact sedan, great for city driving', 18000000, 2021, 'Honda', 'Civic', 18000, 'Manual', 'Petrol', 'Sedan', 'Red', 5, 2, 'available', false),
  ('Lexus RX 2023', 'Premium luxury SUV, perfect condition', 48000000, 2023, 'Lexus', 'RX', 6000, 'Automatic', 'Hybrid', 'SUV', 'Pearl White', 5, 1, 'available', true);

INSERT INTO car_images (car_id, image_url, alt_text, display_order)
SELECT id, 'https://images.unsplash.com/photo-1619405399517-541b4ea8c86b?w=800', 'Mercedes-Benz C-Class exterior', 0 FROM cars WHERE make = 'Mercedes-Benz' LIMIT 1;

INSERT INTO car_features (car_id, feature_name)
SELECT id, unnest(ARRAY[
  'Leather Seats',
  'Sunroof',
  'Advanced Safety Features',
  'Panoramic Windshield',
  'Premium Sound System',
  'Adaptive Cruise Control'
])
FROM cars WHERE make = 'Mercedes-Benz' LIMIT 1;

INSERT INTO faq (question, answer, display_order)
VALUES
  ('What is your warranty policy?', 'All our vehicles come with a 2-year comprehensive warranty covering parts and labor. Extended warranties are available at purchase.', 1),
  ('Do you offer trade-in services?', 'Yes! We accept trade-ins as part of your new vehicle purchase. Visit our Trade-In page to get a valuation.', 2),
  ('What financing options are available?', 'We offer flexible payment plans with installment options. Contact us for personalized financing solutions.', 3),
  ('How do I schedule a test drive?', 'Simply contact us via WhatsApp or fill out the contact form. We''ll arrange a convenient time for your test drive.', 4),
  ('Are the vehicles inspected?', 'Yes, every vehicle undergoes a thorough 150-point inspection before being listed for sale.', 5);
