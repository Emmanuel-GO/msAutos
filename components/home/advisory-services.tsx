'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AdvisoryServices() {
  const services = [
    {
      icon: '💡',
      title: 'Auto Buying Consultation',
      description: 'Expert guidance on which vehicle to buy, what to pay, which variants to avoid, and where to source — before you spend a kobo.',
      price: 'Starting ₦25,000',
    },
    {
      icon: '🔬',
      title: 'Vehicle Inspection Service',
      description: 'Pre-purchase inspection covering mechanical condition, accident history, frame integrity, documentation and risk scoring.',
      price: 'Starting ₦30,000',
    },
    {
      icon: '🗂️',
      title: 'Vehicle Pre-Order Service',
      description: 'We source and coordinate the procurement of a specific vehicle to your exact specification without you entering a dealership.',
      price: 'Starting ₦150,000',
    },
    {
      icon: '🌍',
      title: 'Import Advisory',
      description: 'Full import intelligence covering source pricing, duty and levy estimation, trusted clearing, risk assessment and timeline planning.',
      price: 'Starting ₦50,000',
    },
    {
      icon: '📊',
      title: 'Investor Strategy',
      description: 'Bespoke advisory for high-net-worth individuals and businesses looking to build profitable automotive portfolios.',
      price: 'Custom Pricing',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Advisory Services
          </h2>
          <p className="text-xl text-muted-foreground">
            Structured advisory engagements designed to protect your money and optimise your vehicle decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow flex flex-col">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">
                  {service.description}
                </p>
                <div className="text-primary font-semibold mb-4">{service.price}</div>
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <a
                    href={`https://wa.me/2349012345678?text=I%20am%20interested%20in%20your%20${service.title}%20service`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
