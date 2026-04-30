import Header from '@/components/header'
import Footer from '@/components/footer'
import TradeInForm from '@/components/trade-in/trade-in-form'
import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Trade-In Your Car | Bright Solution Motors',
  description: 'Get fair market value for your current vehicle with our trade-in program',
}

const steps = [
  {
    number: 1,
    title: 'Submit Your Information',
    description: 'Tell us about your current vehicle using our trade-in form',
  },
  {
    number: 2,
    title: 'Get Valuation',
    description: 'Our team evaluates your vehicle and provides a fair market offer',
  },
  {
    number: 3,
    title: 'Inspection',
    description: 'Bring your car for a quick inspection at any of our showrooms',
  },
  {
    number: 4,
    title: 'Complete Transaction',
    description: 'Finalize paperwork and receive payment or apply as down payment',
  },
]

export default function TradeInPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Trade-In Program</h1>
              <p className="text-xl text-muted-foreground">
                Upgrade to your dream car. We offer fair market value for your current vehicle.
              </p>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
              {steps.map((step) => (
                <div key={step.number} className="relative">
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                      {step.number}
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                  {step.number < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <div className="w-6 h-0.5 bg-primary/20"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <div className="bg-card border border-border rounded-lg p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Get Your Quote</h2>
                  <TradeInForm />
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Why Trade-In With Us?</h2>
                <div className="space-y-4">
                  {[
                    'Fair and transparent valuations',
                    'Quick and hassle-free process',
                    'No hidden charges or fees',
                    'Instant payment options',
                    'Expert evaluation team',
                    'Accept all vehicle conditions',
                  ].map((benefit, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-foreground">{benefit}</p>
                    </div>
                  ))}
                </div>

                {/* Info Box */}
                <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <h3 className="font-bold text-foreground mb-2">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our team is ready to help you get the best value for your vehicle.
                  </p>
                  <a
                    href="https://wa.me/2349012345678?text=I%20want%20to%20trade%20in%20my%20vehicle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-primary font-medium hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
