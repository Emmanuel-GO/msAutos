'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'

export default function VehicleProblems() {
  const problems = [
    {
      icon: '⚠️',
      title: 'Flood-Damaged Vehicles',
      description: 'Many imported cars have been damaged by floods. Our inspection team identifies water damage that\'s invisible to the naked eye.',
      solution: 'We thoroughly inspect all vehicles for flood damage and water ingress',
    },
    {
      icon: '🔧',
      title: 'Mechanical Issues',
      description: 'Some imported cars come with hidden mechanical problems. Engine faults, transmission issues, and suspension wear are common.',
      solution: 'Professional pre-purchase inspection and warranty coverage',
    },
    {
      icon: '📋',
      title: 'Documentation Fraud',
      description: 'Fake documents, cloned VINs, and misreported mileage are rampant in the Nigerian car market. You need to verify everything.',
      solution: 'We verify all documents and provide authentic paperwork',
    },
    {
      icon: '💰',
      title: 'Hidden Import Costs',
      description: 'Many dealers hide actual costs including duties, levies, and clearing fees. You end up paying way more than expected.',
      solution: 'Transparent pricing with complete cost breakdown upfront',
    },
    {
      icon: '🛣️',
      title: 'Poor Road Safety',
      description: 'Worn brakes, bald tires, and compromised safety systems put you at risk. Regular maintenance checks are essential.',
      solution: 'All vehicles come with safety certification and GPS tracking',
    },
    {
      icon: '🚨',
      title: 'Stolen Vehicle Risk',
      description: 'Buying from unofficial channels means you\'re at risk of getting a stolen or cloned vehicle. This is a serious legal issue.',
      solution: 'Verified ownership history and secure GPS tracking system',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            🚗 Common Vehicle Problems in Nigeria
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            Importing cars can be risky. Here are the most common problems Nigerian buyers face
          </p>
          <p className="text-lg text-primary font-semibold">
            How MS Autos Protects You
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <Card 
              key={index}
              className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <CardHeader className="pb-3">
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{problem.icon}</div>
                <h3 className="text-lg font-bold text-foreground">{problem.title}</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-destructive mb-2">The Problem:</p>
                  <p className="text-sm text-muted-foreground">{problem.description}</p>
                </div>
                <div className="border-t border-border pt-3">
                  <p className="text-sm font-semibold text-primary mb-2">Our Solution:</p>
                  <p className="text-sm text-foreground font-medium">{problem.solution}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-primary/10 rounded-xl p-8 md:p-12 text-center border border-primary/20 hover:border-primary/40 transition-colors">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Don&apos;t Take the Risk Alone
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Let MS Autos handle the complexity of vehicle importation. We handle inspections, documentation, tracking, and everything in between.
          </p>
          <a
            href="https://wa.me/2349012345678?text=I%20need%20help%20finding%20a%20safe%20imported%20vehicle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            Chat With Our Experts
          </a>
        </div>
      </div>
    </section>
  )
}
