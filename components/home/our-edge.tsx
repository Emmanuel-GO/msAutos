'use client'

import { Card, CardContent } from '@/components/ui/card'

export default function OurEdge() {
  const benefits = [
    {
      icon: '🎯',
      title: 'Independent Advice',
      description: 'We are paid for advice, not commissions. Your interests come first.',
    },
    {
      icon: '💎',
      title: 'Premium Selection',
      description: 'Carefully curated inventory of high-quality vehicles from trusted sources.',
    },
    {
      icon: '📋',
      title: 'Full Transparency',
      description: 'Complete vehicle history, inspection reports, and documentation provided.',
    },
    {
      icon: '🚗',
      title: 'Vehicle Security',
      description: 'All cars come equipped with GPS trackers and tracking systems.',
    },
    {
      icon: '⚡',
      title: 'Fast Processing',
      description: 'Quick RC transfer, instant payment options, and hassle-free transactions.',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Edge</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Why Work With MS Autos
          </p>
          <p className="text-lg text-muted-foreground">
            We&apos;re more than just a dealership. We&apos;re not driven by selling you any specific car—our focus is entirely on helping you find the right vehicle at the right price, with complete transparency and your best interest guiding every decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <CardContent className="p-6 flex flex-col items-center text-center h-full">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Professional Systems Card - Highlight */}
        <Card className="mt-12 border-border bg-primary/5 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
          <CardContent className="p-8">
            <div className="flex items-start gap-4 md:gap-6">
              <div className="text-5xl flex-shrink-0">🏆</div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Industry Excellence</h3>
                <p className="text-muted-foreground">
                  We use structured frameworks and proven methodologies instead of informal visual checks. Data-driven approaches ensure you get the best value for your investment.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
