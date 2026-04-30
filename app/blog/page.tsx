'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export const blogPosts = [
  {
    id: 1,
    slug: 'maintenance-tips-luxury-cars',
    title: 'Essential Maintenance Tips for Luxury Cars',
    category: 'Maintenance',
    excerpt: 'Keep your premium vehicle in pristine condition with our expert maintenance guide covering oil, brakes, tires and more.',
    author: 'MS Team',
    date: '2024-04-15',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&q=80',
    content: `Maintaining a luxury car is essential to preserve its performance, appearance, and value.

## Regular Oil Changes

Use manufacturer-recommended synthetic oil and change every 5,000–10,000 km. Regular oil changes prevent engine wear and maintain optimal performance.

## Tire Maintenance

- Check tire pressure monthly
- Rotate tires every 8,000 km
- Inspect for uneven wear patterns
- Replace when tread depth is low

## Brake System Care

Have brake fluid checked regularly. Replace brake pads before they wear completely and inspect rotors annually.

## Fluid Checks

Coolant, transmission fluid, brake fluid, and power steering fluid should all be inspected and replaced on schedule.

## Battery Maintenance

Check terminals for corrosion, test voltage annually, and replace every 3–5 years.

## Exterior & Interior Care

Wash regularly, wax every 3–6 months, use leather conditioner on seats, and protect the dashboard from UV exposure.

By following these tips, you'll enjoy your luxury car for years while maintaining its value.`,
  },
  {
    id: 2,
    slug: 'car-market-trends-nigeria',
    title: 'Nigeria Car Market Trends: What to Expect in 2025',
    category: 'Market Trends',
    excerpt: 'An in-depth look at the luxury car market in Nigeria — price movements, demand shifts, and smart investment opportunities.',
    author: 'MS Team',
    date: '2024-04-10',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    content: `The Nigerian luxury car market is evolving rapidly, driven by a growing middle class and increased access to vehicle financing.

## Rising Demand for SUVs

SUVs dominate the Nigerian market due to road conditions. Brands like Toyota, Lexus, and Range Rover continue to lead sales.

## Chinese Vehicles Gaining Ground

Affordable and feature-rich Chinese brands like BYD, Changan, and BAIC are gaining significant traction among value-conscious buyers.

## Electric Vehicles on the Horizon

While EV infrastructure is still developing, early adopters are beginning to explore electric options, especially for city driving.

## Price Trends

- Import duties and forex fluctuations continue to impact pricing
- Tokunbo (used imported) vehicles remain the most popular segment
- Brand new vehicles are increasingly accessible through financing

## Investment Opportunities

Luxury vehicles with low mileage and full service history hold their value well. Brands like Mercedes-Benz, BMW, and Lexus offer strong resale potential.

Stay informed and make smart buying decisions in 2025.`,
  },
  {
    id: 3,
    slug: 'buyers-guide-selecting-perfect-car',
    title: "Complete Buyer's Guide: How to Select the Perfect Car",
    category: "Buyer's Guide",
    excerpt: 'Everything you need to know before making your luxury car purchase — budget, inspection, financing, and negotiation.',
    author: 'MS Team',
    date: '2024-04-05',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    content: `Selecting the right car involves careful planning. Here's a step-by-step guide to help you make the best decision.

## Step 1: Set Your Budget

Include purchase price, insurance, maintenance, and fuel costs. Factor in financing if applicable.

## Step 2: Define Your Needs

- Family car or personal use?
- City driving or long-distance?
- Fuel type preference (petrol, diesel, hybrid, electric)?

## Step 3: Research Models

Compare specs, reliability ratings, and ownership costs. Read owner reviews and expert comparisons.

## Step 4: Inspect the Vehicle

- Check service history and mileage
- Look for rust, panel gaps, and paint inconsistencies
- Test all electronics, AC, and infotainment
- Take a thorough test drive

## Step 5: Verify Documentation

Ensure the RC (registration certificate), customs papers, and proof of ownership are clean and legitimate.

## Step 6: Negotiate Smartly

Know the market price before negotiating. Don't rush — a good deal takes patience.

## Step 7: Arrange Financing

Explore installment plans with flexible terms. MS Autos offers customer-friendly payment options.

Follow these steps and you'll drive away with confidence.`,
  },
  {
    id: 4,
    slug: 'rc-transfer-process-explained',
    title: 'RC Transfer Process Explained: Your Complete Guide',
    category: 'Guides',
    excerpt: 'Understanding the RC transfer process in Nigeria and how MS Autos makes it fast, legal, and completely hassle-free.',
    author: 'MS Team',
    date: '2024-03-30',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
    content: `The RC (Registration Certificate) transfer is one of the most important steps when buying or selling a vehicle in Nigeria.

## What is RC Transfer?

RC transfer is the legal process of changing a vehicle's ownership from the seller to the buyer in the FRSC (Federal Road Safety Corps) database.

## Why It Matters

Driving a vehicle without proper RC transfer exposes you to legal risks. It also affects insurance claims and resale value.

## The Process

- Seller provides original RC, proof of ownership, and valid ID
- Buyer submits application at the state vehicle licensing office
- Documents are verified and processed
- New RC is issued in the buyer's name

## How Long Does It Take?

With all documents in order, the process typically takes 2–4 weeks. MS Autos handles this on your behalf for a seamless experience.

## What MS Autos Handles

- Document verification
- Application submission
- Follow-up with licensing authorities
- Delivery of new RC to you

We make RC transfer stress-free so you can focus on enjoying your new car.`,
  },
  {
    id: 5,
    slug: 'luxury-car-financing-options',
    title: 'Luxury Car Financing: Available Options & Best Deals',
    category: 'Finance',
    excerpt: 'Explore flexible financing options that make owning your dream luxury car today more accessible than ever.',
    author: 'MS Team',
    date: '2024-03-25',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    content: `Owning a luxury car doesn't have to mean paying the full price upfront. Here's how financing works at MS Autos.

## Installment Plans

We offer flexible monthly payment plans with competitive interest rates. Choose terms from 6 to 36 months based on your budget.

## Down Payment Options

A higher down payment reduces your monthly installment and total interest paid. We work with you to find the right balance.

## Interest Rates

Our standard rate is 8% per annum, with options for lower rates depending on your credit profile and down payment.

## What You Need to Apply

- Valid government-issued ID
- Proof of income (3 months bank statement)
- Utility bill for address verification
- BVN

## Benefits of Financing with MS Autos

- No hidden charges
- Transparent repayment schedule
- Early repayment allowed without penalty
- Quick approval process

## Use Our Calculator

Visit our inventory page and use the built-in installment calculator to estimate your monthly payments before committing.

Start your journey to luxury car ownership today.`,
  },
  {
    id: 6,
    slug: 'selling-your-car-quick-tips',
    title: 'Quick Tips for Getting the Best Price When Selling Your Car',
    category: 'Selling Guide',
    excerpt: "Maximize your car's resale value with these proven strategies from our expert sales team.",
    author: 'MS Team',
    date: '2024-03-20',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80',
    content: `Getting the best price for your car requires preparation, presentation, and the right timing.

## 1. Clean and Detail Your Car

First impressions matter. A professionally detailed car can command significantly higher offers than a dirty one.

## 2. Fix Minor Issues

Address small dents, scratches, and mechanical issues before listing. The cost of repairs is often less than the price reduction buyers will demand.

## 3. Gather All Documents

Have your RC, service history, customs papers, and insurance documents ready. Complete documentation builds buyer confidence.

## 4. Know Your Market Value

Research similar vehicles online to understand the going rate. Price competitively but leave room for negotiation.

## 5. Take Quality Photos

Good lighting, multiple angles, and clean backgrounds make your listing stand out. Include interior, exterior, and engine bay shots.

## 6. Be Honest About Condition

Disclose any known issues. Transparency builds trust and prevents deals from falling through at the last minute.

## 7. Time Your Sale

The market is typically more active at the start of the year and before major holidays. Avoid selling during economic downturns if possible.

## Trade-In Option

MS Autos offers trade-in valuations. Bring your car in and we'll give you a fair market offer on the spot.`,
  },
  {
    id: 7,
    slug: 'top-suvs-nigeria-2024',
    title: 'Top 5 SUVs Dominating Nigerian Roads in 2024',
    category: 'Reviews',
    excerpt: 'From the rugged Land Cruiser to the sleek Lexus RX — these are the SUVs Nigerians love most and why.',
    author: 'MS Team',
    date: '2024-03-15',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    content: `SUVs are the vehicle of choice for most Nigerian drivers. Here are the top 5 dominating the roads in 2024.

## 1. Toyota Land Cruiser

The undisputed king of Nigerian roads. Bulletproof reliability, excellent ground clearance, and strong resale value make it a perennial favourite.

## 2. Lexus LX 570

The luxury version of the Land Cruiser. Offers premium interior, advanced tech, and the same legendary off-road capability.

## 3. Mercedes-Benz GLE

A perfect blend of luxury and performance. The GLE offers a smooth ride, cutting-edge infotainment, and impressive safety features.

## 4. Range Rover Sport

For those who want style and capability. The Range Rover Sport turns heads while handling any terrain with ease.

## 5. Lexus RX 350

The most popular luxury crossover in Nigeria. Comfortable, reliable, and packed with features at a relatively accessible price point.

## Honourable Mentions

- Toyota Highlander
- Honda Pilot
- Hyundai Tucson

All five of these models are available through MS Autos. Contact us to check current stock and pricing.`,
  },
  {
    id: 8,
    slug: 'car-importation-guide-nigeria',
    title: 'How Car Importation Works: A Step-by-Step Guide',
    category: 'Guides',
    excerpt: 'From sourcing overseas to delivery at your doorstep — here is exactly how MS Autos handles your car importation.',
    author: 'MS Team',
    date: '2024-03-10',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    content: `Importing a car can seem complex, but with the right partner it's straightforward. Here's how MS Autos does it.

## Step 1: Vehicle Selection

We source vehicles from trusted dealers and auctions in the USA, UK, and China. You can specify your preferred make, model, year, and budget.

## Step 2: Inspection & Verification

Every vehicle undergoes a thorough pre-shipment inspection. We verify VIN, mileage, accident history, and mechanical condition.

## Step 3: Payment & Documentation

Once you approve the vehicle, you make payment. We handle all export documentation including title, bill of lading, and export certificate.

## Step 4: Shipping

Vehicles are shipped via reputable freight companies. Transit time is typically 4–8 weeks depending on origin.

## Step 5: Customs Clearance

We handle all customs documentation and duty payments at the Nigerian port. No surprises, no hidden fees.

## Step 6: Delivery

Your vehicle is delivered to our Lagos facility for final inspection and detailing before handover to you.

## Why Import with MS Autos?

- Transparent pricing with no hidden costs
- Real-time shipment tracking
- Full documentation support
- Post-delivery support and warranty options

Contact us today to start your importation order.`,
  },
  {
    id: 9,
    slug: 'electric-vehicles-nigeria-future',
    title: 'Electric Vehicles in Nigeria: Are We Ready?',
    category: 'Market Trends',
    excerpt: 'EVs are arriving in Nigeria. We explore the infrastructure, costs, and what it means for car buyers right now.',
    author: 'MS Team',
    date: '2024-03-05',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
    content: `Electric vehicles are no longer a distant concept in Nigeria. Here's the current state of EVs and what buyers should know.

## Current EV Landscape

A handful of EVs are already on Nigerian roads, primarily BYD, Tesla, and Hongqi models. Most are owned by early adopters and corporate fleets.

## Charging Infrastructure

This remains the biggest challenge. Public charging stations are limited, but home charging is viable for most urban dwellers with stable power supply.

## Cost of Ownership

EVs have higher upfront costs but significantly lower running costs. No fuel, minimal servicing, and fewer moving parts mean long-term savings.

## Government Policy

The Nigerian government has signalled interest in promoting EVs through reduced import duties and incentives, though implementation is still in progress.

## Best EVs Available Now

- BYD Yuan Pro — compact and affordable
- BYD Atto 3 — practical family SUV
- Hongqi E-HS9 — flagship luxury EV

## Should You Buy an EV Now?

If you have reliable home power and primarily drive within Lagos or Abuja, an EV is a viable and cost-effective choice today.

MS Autos stocks select EV models. Ask us about availability and charging solutions.`,
  },
]

const categories = ['All', 'Maintenance', 'Market Trends', "Buyer's Guide", 'Guides', 'Finance', 'Selling Guide', 'Reviews']

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-primary/10 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">MS Autos Blog</h1>
              <p className="text-xl text-muted-foreground">
                Expert insights on luxury vehicles, market trends, buying guides, and car care tips.
              </p>
            </div>
          </div>
        </section>

        {/* Posts */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full"
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="bg-card border-border hover:shadow-lg transition-shadow h-full overflow-hidden cursor-pointer group">
                    <div className="w-full h-52 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardHeader>
                      <span className="text-xs bg-primary/15 text-primary px-3 py-1 rounded-full w-fit">
                        {post.category}
                      </span>
                      <CardTitle className="line-clamp-2 text-foreground group-hover:text-primary transition mt-2">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                        Read More <ArrowRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="bg-primary/10 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Never Miss an Article</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe for the latest insights on luxury cars, market trends, and expert tips.
              </p>
              <form className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
