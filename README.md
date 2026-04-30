# Bright Solution Motors - Premium Car Dealership Platform

A modern, responsive web application for a premium car dealership in Nigeria. Built with Next.js 16, React 19, and Tailwind CSS.

## Features

### Core Features
- **Responsive Design**: Mobile-first approach optimized for 70%+ mobile audience in Nigeria
- **Vehicle Inventory**: Browse premium cars with advanced filtering (brand, price, year, body type, fuel type)
- **Car Details**: Comprehensive vehicle information with image galleries and specifications
- **Installment Calculator**: Calculate monthly payments with flexible terms and interest rates
- **Wishlist System**: Save favorite vehicles locally (localStorage)
- **Car Comparison**: Compare multiple vehicles side-by-side
- **Trade-In Program**: Submit trade-in requests with estimated valuations
- **Newsletter Signup**: Email subscription system
- **Contact & Inquiry**: WhatsApp integration throughout the platform
- **FAQ Section**: Common questions answered
- **Admin Dashboard**: Manage inventory and track inquiries

### Technical Features
- **SEO Optimized**: XML sitemap, robots.txt, open graph tags
- **Analytics**: Google Analytics 4 and Meta Pixel integration
- **Performance**: Optimized for fast loading on mobile networks
- **Nigerian Naira**: All prices formatted in ₦ (NGN)
- **Flexible Payment Plans**: Display financing options
- **WhatsApp CTA**: Direct messaging integration for inquiries

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS 4
- **Database**: Supabase PostgreSQL (configured, ready for data)
- **Authentication**: Supabase Auth (ready to implement)
- **Analytics**: Google Analytics 4 + Meta Pixel
- **Deployment**: Vercel

## Project Structure

```
/app
  /admin              - Admin dashboard pages
  /api                - API routes (seed, subscribe, contact, trade-in, etc.)
  /cars               - Car detail pages
  /compare            - Car comparison page
  /contact            - Contact page
  /faq                - FAQ page
  /inventory          - Car inventory/listing page
  /trade-in           - Trade-in page
  /wishlist           - Wishlist page
  /about              - About page
  layout.tsx          - Root layout with analytics
  page.tsx            - Homepage
  
/components
  /home               - Homepage sections (hero, featured-cars, newsletter, etc.)
  /inventory          - Inventory client components
  /cars               - Car detail and calculator components
  /trade-in           - Trade-in form components
  /contact            - Contact form components
  /ui                 - shadcn/ui components
  header.tsx          - Navigation header
  footer.tsx          - Footer
  wishlist-button.tsx - Wishlist toggle button

/lib
  supabase.ts         - Supabase client configuration
  wishlist-context.tsx- Wishlist context provider
  analytics.ts        - Analytics tracking functions
  utils/
    formatting.ts     - Price formatting and utility functions

/scripts
  01-init-schema.sql  - Database schema initialization
  seed-cars.mjs       - Sample data seeding script
  setup-db.mjs        - Database setup script

/public
  robots.txt          - SEO robots file
  sitemap.xml         - XML sitemap
```

## Getting Started

### Prerequisites
- Node.js 18+ with pnpm
- Supabase account (for database)
- Optional: Google Analytics and Meta Pixel accounts

### Installation

1. **Clone/Download the project**
```bash
cd bright-solution-motors
pnpm install
```

2. **Set up environment variables**

Create a `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_ga_measurement_id
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=your_facebook_pixel_id
```

3. **Initialize the database**

Option A: Using the API endpoint
```bash
curl http://localhost:3000/api/init-db
```

Option B: Using the seed endpoint
```bash
curl http://localhost:3000/api/seed
```

4. **Run the development server**
```bash
pnpm dev
```

Visit `http://localhost:3000`

## Environment Variables

### Required
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key

### Optional
- `NEXT_PUBLIC_GA_ID` - Google Analytics Measurement ID
- `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` - Meta Pixel ID
- `POSTGRES_URL` - Direct PostgreSQL connection (for scripts)

## Key Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with featured cars |
| `/inventory` | Full car inventory with filters |
| `/cars/[slug]` | Car detail page |
| `/compare` | Car comparison tool |
| `/wishlist` | Saved vehicles |
| `/trade-in` | Trade-in request form |
| `/contact` | Contact form |
| `/faq` | Frequently asked questions |
| `/about` | About the dealership |
| `/admin` | Admin dashboard |

## Database Schema

### Core Tables
- **cars** - Vehicle listings with specs and pricing
- **car_images** - Images for each vehicle
- **car_features** - Detailed features/specifications
- **wishlists** - User saved vehicles
- **trade_ins** - Trade-in requests
- **inquiries** - Customer inquiries
- **contact_submissions** - Contact form submissions
- **email_subscribers** - Newsletter subscribers
- **faq** - Frequently asked questions

## Analytics

### Tracked Events
- **view_item** - When users view a car
- **search** - When users filter inventory
- **add_to_wishlist** - When users save a car
- **contact** - When users click WhatsApp
- **calculate_payment** - When using calculator
- **generate_lead** - Trade-in submissions

### Goals
- Newsletter signups
- Contact inquiries
- Trade-in requests
- WhatsApp clicks

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
- Visit vercel.com
- Import the GitHub repository
- Add environment variables
- Click Deploy

3. **Post-Deployment**
- Update domain in Vercel settings
- Configure analytics IDs
- Update open graph image
- Submit sitemap to Google Search Console

### Production Checklist
- [ ] Update `NEXT_PUBLIC_SUPABASE_URL` for production
- [ ] Add Google Analytics ID
- [ ] Add Meta Pixel ID
- [ ] Set up email notifications for inquiries
- [ ] Configure custom domain
- [ ] Update contact phone numbers
- [ ] Add real car images
- [ ] Populate database with actual inventory
- [ ] Set up email service for newsletters
- [ ] Configure WhatsApp Business for better integration
- [ ] Add SSL certificate
- [ ] Set up monitoring and error tracking

## Customization

### Branding
- Update colors in `app/globals.css` (design tokens)
- Modify company info in footer
- Replace logo/images in public folder

### Pricing & Terms
- Update interest rates in `lib/utils/formatting.ts`
- Modify payment term defaults in `installment-calculator.tsx`
- Update min/max price filters in `inventory-client.tsx`

### Content
- Update FAQ in `/app/faq/page.tsx`
- Edit About page in `/app/about/page.tsx`
- Modify homepage sections in `/components/home/`

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- Lazy loading for components below the fold
- Optimized for mobile networks
- Compressed assets
- CDN delivery via Vercel

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security

- SQL injection prevention with parameterized queries
- XSS protection with Next.js built-in sanitization
- CSRF protection for forms
- Secure headers via Vercel
- Row Level Security (RLS) on Supabase tables

## Future Enhancements

- User authentication and profiles
- Online booking system
- Extended vehicle comparison
- 360° vehicle image viewer
- Live chat support
- Mobile app
- Virtual test drives
- Service appointment booking
- Customer reviews and ratings

## Support & Contact

- Email: info@brightsolutionmotors.com
- Phone: +234 901 234 5678
- WhatsApp: +234 901 234 5678

## License

Proprietary - Bright Solution Motors

## Notes

- All prices are in Nigerian Naira (₦)
- 8% annual interest rate on financing
- WhatsApp numbers should be updated in configuration
- Email addresses for inquiries should be configured
- All external links open in new tabs
- Mobile-optimized for Nigerian network speeds
