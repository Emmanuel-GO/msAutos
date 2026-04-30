-- Add image support to vehicles table
-- Run this in your Supabase SQL Editor

-- Single primary image URL
ALTER TABLE vehicles ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Array of multiple image URLs (for gallery)
ALTER TABLE vehicles ADD COLUMN IF NOT EXISTS image_urls TEXT[];

-- Example: update a vehicle with images
-- UPDATE vehicles SET
--   image_url = 'https://your-image-url.com/car1.jpg',
--   image_urls = ARRAY[
--     'https://your-image-url.com/car1-front.jpg',
--     'https://your-image-url.com/car1-side.jpg',
--     'https://your-image-url.com/car1-interior.jpg'
--   ]
-- WHERE id = 1;
