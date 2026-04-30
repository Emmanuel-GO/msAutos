import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, DollarSign, FileText, Zap, Shield, Clock } from 'lucide-react'
import Link from 'next/link'
import { whatsappUrl } from '@/lib/config'

const services = [
  {
    icon: DollarSign,
    title: 'Best Pricing',
    description: 'Competitive prices on all luxury vehicles. We guarantee the best market rates with transparent pricing.',
  },
  {
    icon: Zap,
    title: 'Fast RC Transfer',
    description: 'Complete RC transfer within 24-48 hours. Our expert team handles all documentation and registration.',
  },
  {
    icon: CheckCircle,
    title: 'Instant Payment',
    description: 'Sell your car instantly. Get paid on the spot when you bring your vehicle to us.',
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: 'Every vehicle is thoroughly inspected and certified. We guarantee authenticity and mechanical soundness.',
  },
  {
    icon: FileText,
    title: 'Complete Documentation',
    description: 'All documents including service history, inspection reports, and ownership papers included.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer support via WhatsApp and phone for any queries or assistance.',
  },
]

const buyingProcess = [
  {
    step: 1,
    title: 'Browse Selection',
    description: 'Explore our extensive collection of premium vehicles with detailed specifications and high-quality images.',
  },
  {
    step: 2,
    title: 'Schedule Inspection',
    description: 'Book a test drive or bring a mechanic for professional inspection. We provide complete transparency.',
  },
  {
    step: 3,
    title: 'Negotiate & Agree',
    description: 'Flexible negotiation with instant payment options. No hidden charges or surprise fees.',
  },
  {
    step: 4,
    title: 'Quick RC Transfer',
    description: 'Seamless RC transfer within 24-48 hours with all documentation handled by our team.',
  },
  {
    step: 5,
    title: 'Enjoy Your Car',
    description: 'Drive home in your dream vehicle with full peace of mind and warranty coverage.',
  },
]

const sellingProcess = [
  {
    step: 1,
    title: 'Quick Valuation',
    description: 'Get instant valuation of your vehicle. No lengthy paperwork or long waiting periods.',
  },
  {
    step: 2,
    title: 'Instant Payment',
    description: 'Receive payment immediately upon agreement. Cash or bank transfer options available.',
  },
  {
    step: 3,
    title: 'We Handle Everything',
    description: 'Our team manages RC transfer, documentation, and all registration requirements.',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-primary/10 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Services</h1>
              <p className="text-xl text-muted-foreground mb-8">
                End-to-end solutions for buying and selling premium luxury vehicles. Enjoy competitive pricing, fast and secure payments, and a seamless, hassle-free ownership transfer process.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Why Choose MS?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Card key={index} className="bg-card/50 border-border hover:bg-card transition">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-primary mb-4" />
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Buying Process */}
        <section className="py-16 md:py-24 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">How to Buy</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {buyingProcess.map((item) => (
                <div key={item.step} className="relative">
                  <div className="bg-primary/20 rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  {item.step < 5 && (
                    <div className="hidden lg:block absolute top-12 -right-3 text-primary text-2xl">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selling Process */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">How to Sell</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Sell your car to MS in minutes. We offer instant valuation, immediate payment, and handle all paperwork.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {sellingProcess.map((item) => (
                <Card key={item.step} className="bg-card/50 border-border">
                  <CardHeader>
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <span className="font-bold text-primary">{item.step}</span>
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href={whatsappUrl('I want to sell my car. Can you give me a quick valuation?')} target="_blank" rel="noopener noreferrer">
                  Start Selling Now
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Import Services Section */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">🌍 End-to-End Car Importation Services</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto text-lg">
              We handle the complete car importation journey for you. From sourcing the right vehicle to customs clearance and final delivery, our expert team ensures a smooth, transparent, and hassle-free process.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '🔍', title: 'Vehicle Sourcing', desc: 'We find and source the exact vehicle you want from trusted suppliers worldwide.' },
                { icon: '✈️', title: 'International Shipping', desc: 'Secure and insured shipping to Nigeria with door-to-door delivery options.' },
                { icon: '📋', title: 'Customs Clearance', desc: 'Complete handling of all customs documentation and duty calculations.' },
                { icon: '📝', title: 'Documentation', desc: 'All paperwork, registration, and RC transfer handled by our expert team.' },
              ].map((item, idx) => (
                <Card key={idx} className="bg-card/50 border-border hover:shadow-lg transition">
                  <CardHeader>
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href={whatsappUrl('I want to import a car. Please guide me through the process.')} target="_blank" rel="noopener noreferrer">
                  Start Import Process
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-lg mb-8 opacity-90">
                Whether you&apos;re buying or selling, our expert team is here to make the process smooth and transparent.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  <Link href="/inventory">Browse Vehicles</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <a href={whatsappUrl('Hi, I need assistance')} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
