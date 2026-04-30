'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function CarTrackers() {
  const features = [
    {
      icon: '📍',
      title: 'Real-Time GPS Tracking',
      description: 'Know exactly where your car is at all times with live GPS coordinates updated every 30 seconds.',
      benefit: 'Instant location awareness',
    },
    {
      icon: '⚡',
      title: 'Speed Monitoring',
      description: 'Get alerts if your car exceeds set speed limits. Perfect for monitoring drivers or fleet management.',
      benefit: 'Safety and compliance',
    },
    {
      icon: '🔋',
      title: 'Battery Status',
      description: 'Monitor vehicle battery health and get alerts for low battery situations before breakdowns occur.',
      benefit: 'Prevent unexpected failures',
    },
    {
      icon: '🚨',
      title: 'Theft Alert System',
      description: 'Instant notifications if your car is moved without authorization or tampered with. Recoverable by police.',
      benefit: 'Complete peace of mind',
    },
    {
      icon: '📊',
      title: 'Fuel Consumption Tracking',
      description: 'Monitor fuel efficiency and detect unusual fuel drainage that could indicate leaks or theft.',
      benefit: 'Save on fuel costs',
    },
    {
      icon: '🔐',
      title: 'Remote Engine Kill',
      description: 'In emergencies, disable your vehicle remotely through the mobile app to prevent theft or unauthorized use.',
      benefit: 'Maximum security control',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            🛰️ Advanced GPS Tracking System
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            All MS Autos vehicles come equipped with state-of-the-art GPS tracking and security systems
          </p>
          <p className="text-lg text-primary font-semibold">
            Complete Control at Your Fingertips
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="border-border hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <CardHeader className="pb-3">
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{feature.description}</p>
                <div className="bg-primary/10 rounded p-3 border-l-4 border-primary">
                  <p className="text-sm font-semibold text-primary">{feature.benefit}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Left Side */}
          <div className="bg-muted/50 rounded-xl p-8 border border-border hover:border-primary transition-colors">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span>🎯</span> Why You Need Car Tracking
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Protect your investment from theft</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Monitor driver behavior and safety</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Reduce insurance premiums</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Recover stolen vehicles faster</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Optimize fleet management</span>
              </li>
            </ul>
          </div>

          {/* Right Side */}
          <div className="bg-primary/10 rounded-xl p-8 border border-primary/20 hover:border-primary transition-colors">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span>🔒</span> Security Features Included
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Lifetime GPS tracking system installation</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">24/7 monitoring and alert notifications</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Mobile app with real-time vehicle tracking</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Theft recovery assistance coordination</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold flex-shrink-0">✓</span>
                <span className="text-muted-foreground">Insurance premium discounts available</span>
              </li>
            </ul>
            <Button 
              asChild
              className="w-full mt-6 bg-primary hover:bg-primary/90"
            >
              <a
                href="https://wa.me/2349012345678?text=I%20want%20to%20learn%20more%20about%20the%20tracking%20system"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn More
              </a>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-muted/50 rounded-xl p-8 border border-border">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">2,500+</div>
            <p className="text-muted-foreground">Active Trackers Installed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">₦500M+</div>
            <p className="text-muted-foreground">Value of Vehicles Recovered</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
            <p className="text-muted-foreground">System Uptime</p>
          </div>
        </div>
      </div>
    </section>
  )
}
