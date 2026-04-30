import { Check, Award, DollarSign, Headphones, Shield, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Premium Selection',
    description: 'Carefully curated inventory of verified, quality vehicles',
  },
  {
    icon: DollarSign,
    title: 'Flexible Financing',
    description: 'Installment plans tailored to your budget and timeline',
  },
  {
    icon: TrendingUp,
    title: 'Trade-In Options',
    description: 'Get fair market value for your current vehicle',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'WhatsApp support available anytime for inquiries',
  },
  {
    icon: Shield,
    title: 'Verified Titles',
    description: 'All vehicles come with verified ownership documents',
  },
  {
    icon: Check,
    title: 'Quality Assured',
    description: 'Every car inspected and serviced before delivery',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;re committed to providing the best car buying experience in Nigeria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
