import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Globe, Shield, Truck, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { whatsappUrl } from '@/lib/config'

export const metadata = {
  title: 'US Market Vehicles | MS Autos',
  description: 'Browse premium US market vehicles — Mercedes-Benz, BMW, Lexus, Toyota 2023 and above. We source and deliver to Nigeria and worldwide.',
}

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-us" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-us)" />
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff" />
    </svg>
  )
}

const cars = [
  // Mercedes-Benz
  {
    brand: 'Mercedes-Benz',
    name: 'GLE 450 AMG Line',
    year: '2023–2025',
    category: 'Luxury SUV',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    description: 'The GLE 450 redefines what a luxury SUV should be. With its turbocharged inline-6 engine, AIRMATIC air suspension, and a cabin wrapped in Nappa leather, every journey feels first-class. The MBUX infotainment system with augmented reality navigation keeps you connected and in control.',
    highlights: ['3.0L Turbocharged I6 367HP', 'AIRMATIC Air Suspension', 'MBUX with AR Navigation', 'Burmester 3D Surround Sound', 'Driver Assistance Package'],
  },
  {
    brand: 'Mercedes-Benz',
    name: 'S-Class S500',
    year: '2023–2025',
    category: 'Flagship Sedan',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80',
    description: 'The S-Class has always set the benchmark for automotive luxury, and the latest generation raises the bar further. With rear-axle steering, active ambient lighting with 64 colours, and a rear-seat entertainment system that rivals a private jet, the S500 is the pinnacle of motoring.',
    highlights: ['3.0L Biturbo I6 429HP', 'E-Active Body Control', 'Rear-Axle Steering', '12.8" OLED Central Display', 'Level 3 Autonomous Capability'],
  },
  {
    brand: 'Mercedes-Benz',
    name: 'EQS 580 4MATIC',
    year: '2023–2025',
    category: 'Electric Flagship',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    description: 'The EQS is Mercedes-Benz\'s electric masterpiece — a zero-emission flagship with a 770km range and the revolutionary Hyperscreen spanning the entire dashboard. Silent, swift, and supremely luxurious, it represents the future of premium motoring.',
    highlights: ['516HP Dual Motor AWD', '770km WLTP Range', 'Hyperscreen Dashboard', '10-minute 100km Fast Charge', 'Rear-Axle Steering 10°'],
  },

  // BMW
  {
    brand: 'BMW',
    name: 'X7 xDrive40i',
    year: '2023–2025',
    category: 'Full-Size Luxury SUV',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    description: 'BMW\'s largest and most commanding SUV, the X7 makes an unmistakable statement. With three rows of genuine luxury seating, a panoramic Sky Lounge roof, and BMW\'s latest iDrive 8 system, it combines the space of a limousine with the dynamics of a sports car.',
    highlights: ['3.0L TwinPower Turbo 375HP', 'Sky Lounge Panoramic Roof', 'iDrive 8 with 14.9" Display', 'Bowers & Wilkins Diamond Sound', '7-Seat Executive Configuration'],
  },
  {
    brand: 'BMW',
    name: 'M5 Competition',
    year: '2023–2025',
    category: 'Performance Sedan',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
    description: 'The M5 Competition is the ultimate expression of BMW\'s M philosophy — a super-saloon that can lap the Nürburgring yet carry four adults in supreme comfort. Its twin-turbo V8 produces 625HP, launching it from 0–100 in just 3.3 seconds while remaining perfectly composed.',
    highlights: ['4.4L Twin-Turbo V8 625HP', '0–100km/h in 3.3 seconds', 'M xDrive AWD System', 'Carbon Ceramic Brakes', 'M Carbon Bucket Seats'],
  },
  {
    brand: 'BMW',
    name: 'iX xDrive50',
    year: '2023–2025',
    category: 'Electric SAV',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    description: 'The BMW iX is a bold vision of the future — a technology flagship that happens to be electric. Its hexagonal kidney grille, sustainable interior materials, and 630km range make it as progressive as it is practical. The iX is not just a car; it\'s a statement of intent.',
    highlights: ['523HP Dual Motor AWD', '630km WLTP Range', 'Curved 14.9" Display', 'Harman Kardon Surround Sound', 'Level 2+ Autonomous Driving'],
  },

  // Lexus
  {
    brand: 'Lexus',
    name: 'LX 600 Ultra Luxury',
    year: '2023–2025',
    category: 'Flagship SUV',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    description: 'The Lexus LX 600 Ultra Luxury is the most opulent SUV Lexus has ever built. With a 4-seat configuration, ottoman rear seats, and a refrigerated centre console, it transforms every road into a first-class lounge. Built on Toyota\'s legendary reliability, it will outlast everything else on Nigerian roads.',
    highlights: ['3.5L Twin-Turbo V6 409HP', '4-Seat Ultra Luxury Config', 'Ottoman Rear Seats', 'Refrigerated Centre Console', 'Multi-Terrain Select 4WD'],
  },
  {
    brand: 'Lexus',
    name: 'RX 500h F Sport',
    year: '2023–2025',
    category: 'Luxury Crossover',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    description: 'The all-new RX 500h F Sport Performance is the most powerful RX ever made. Its plug-in hybrid system delivers 366HP with the sharpest handling in the RX\'s history. The bold new design language, inspired by the LFA supercar, makes it the most striking Lexus on the road today.',
    highlights: ['2.4L Turbo Hybrid 366HP', '0–100km/h in 6.0 seconds', 'Direct4 AWD System', '14" Touchscreen Display', 'Mark Levinson 21-Speaker Audio'],
  },
  {
    brand: 'Lexus',
    name: 'LS 500h AWD',
    year: '2023–2025',
    category: 'Flagship Sedan',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
    description: 'The Lexus LS 500h is Japan\'s answer to the Mercedes S-Class — and in many ways it surpasses it. Hand-assembled by Takumi craftsmen, every stitch and surface is perfected to a standard no machine can replicate. The hybrid powertrain delivers effortless performance with exceptional fuel economy.',
    highlights: ['3.5L V6 Hybrid 354HP', 'Kiriko Glass Interior Trim', '23-Speaker Mark Levinson Audio', 'Shiatsu Massage Rear Seats', 'Lexus Safety System+ 3.0'],
  },

  // Toyota
  {
    brand: 'Toyota',
    name: 'Land Cruiser 300 GR Sport',
    year: '2023–2025',
    category: 'Premium Off-Roader',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    description: 'The Land Cruiser 300 is the most capable and refined Land Cruiser ever built. Its new twin-turbo V6 is lighter and more powerful than the old V8, while the new KDSS+ suspension system makes it equally at home on Lagos expressways and off-road trails. A true legend, reimagined.',
    highlights: ['3.5L Twin-Turbo V6 415HP', 'E-KDSS+ Suspension', 'Multi-Terrain Monitor', 'Crawl Control System', '14" Multimedia Display'],
  },
  {
    brand: 'Toyota',
    name: 'Sequoia Platinum Hybrid',
    year: '2023–2025',
    category: 'Full-Size SUV',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
    description: 'The Toyota Sequoia Platinum is America\'s most capable full-size hybrid SUV. With seating for eight and a twin-turbo hybrid V6 that produces 437HP, it tows up to 9,000 lbs while achieving remarkable fuel efficiency. The Platinum trim adds a panoramic roof, JBL audio, and captain\'s chairs.',
    highlights: ['2.4L Twin-Turbo Hybrid 437HP', '8-Passenger Seating', 'JBL Premium Audio', 'Panoramic Moonroof', 'Toyota Safety Sense 2.5+'],
  },
  {
    brand: 'Toyota',
    name: 'Crown Platinum',
    year: '2023–2025',
    category: 'Sport Sedan/SUV',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    description: 'The Toyota Crown is unlike anything Toyota has built before — a bold, elevated sport sedan that blends the best of a car and SUV. Its plug-in hybrid system delivers 340HP with near-silent electric driving in the city. The Crown Platinum is for those who refuse to compromise on style or substance.',
    highlights: ['2.5L PHEV 340HP', 'All-Wheel Drive Standard', 'Panoramic Glass Roof', '12.3" Touchscreen', 'Toyota Safety Sense 3.0'],
  },
]

const brands = ['All', 'Mercedes-Benz', 'BMW', 'Lexus', 'Toyota']

const steps = [
  { icon: '💬', title: 'Choose Your Car', desc: 'Browse our selection or tell us exactly what you want — year, trim, colour, options.' },
  { icon: '🔍', title: 'We Source It', desc: 'We locate your vehicle from verified US dealers and auction houses at the best price.' },
  { icon: '✅', title: 'Inspection & Approval', desc: 'Full pre-shipment inspection with photos sent to you before we proceed.' },
  { icon: '🚢', title: 'Shipping & Customs', desc: 'We handle all freight, port clearance, and customs documentation to Nigeria or worldwide.' },
  { icon: '🚗', title: 'Delivered to You', desc: 'Your car arrives fully inspected and ready for handover — anywhere in the world.' },
]

export default function USMarketPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative py-24 md:py-36 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1600&q=90"
              alt="US Market Vehicles"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-blue-700/90 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🌍 US & Global Market
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">US Market Vehicles</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-8">
              Mercedes-Benz. BMW. Lexus. Toyota. We source the latest models directly from the US and deliver them to Nigeria — or anywhere in the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold">
                <a
                  href={whatsappUrl('Hi MS Autos, I am interested in a US Market vehicle. Please guide me.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Order on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                <Link href="/">← Back to Home</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why US Market */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">Why Buy from the US Market?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">American-spec vehicles offer the best combination of features, pricing, and availability for the global market.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Globe className="w-6 h-6" />, title: 'Global Availability', desc: 'The US has the widest selection of new and nearly-new premium vehicles at competitive prices.' },
                { icon: <Shield className="w-6 h-6" />, title: 'Verified History', desc: 'Every vehicle comes with a full CARFAX report — no hidden accidents or odometer fraud.' },
                { icon: <Truck className="w-6 h-6" />, title: 'Worldwide Delivery', desc: 'We ship to Nigeria, Ghana, UK, Canada, and anywhere else in the world you need it.' },
                { icon: <CheckCircle className="w-6 h-6" />, title: 'Latest Models', desc: '2023 and above — get the newest technology, safety features, and design updates.' },
              ].map((item, i) => (
                <Card key={i} className="text-center">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">{item.icon}</div>
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-3">How It Works</h2>
              <p className="text-muted-foreground">From selection to delivery — a seamless 5-step process.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl mb-3">{step.icon}</div>
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">{i + 1}</div>
                  <h3 className="font-bold text-foreground mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vehicle Grid */}
        <section className="py-16 md:py-24 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">2023–2025 Premium Vehicles</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Every vehicle below can be sourced from the US and delivered to you in Nigeria or anywhere in the world. Contact us on WhatsApp to get started.
              </p>
            </div>

            {/* Brand sections */}
            {['Mercedes-Benz', 'BMW', 'Lexus', 'Toyota'].map((brand) => (
              <div key={brand} className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <h3 className="text-2xl font-bold text-foreground">{brand}</h3>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cars.filter((c) => c.brand === brand).map((car, i) => (
                    <Card key={i} className="overflow-hidden hover:shadow-xl transition-shadow group">
                      <div className="h-52 overflow-hidden relative">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                          {car.year}
                        </div>
                        <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                          {car.category}
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <h4 className="text-lg font-bold text-foreground mb-2">{car.name}</h4>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{car.description}</p>
                        <ul className="space-y-1.5 mb-5">
                          {car.highlights.map((h, j) => (
                            <li key={j} className="flex items-center gap-2 text-xs text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <Button asChild size="sm" className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white">
                          <a
                            href={whatsappUrl(`Hi MS Autos, I am interested in the ${car.year} ${car.name}. Please provide pricing and availability.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                            Inquire on WhatsApp
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Don't See Your Dream Car?</h2>
            <p className="opacity-90 mb-8">
              We can source any make, model, year, or trim from the US market. Just tell us what you want — we handle everything from sourcing to delivery at your doorstep.
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold">
              <a
                href={whatsappUrl('Hi MS Autos, I want a specific US market vehicle that is not listed. Please help me source it.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Request Any Vehicle
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
