'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Star } from 'lucide-react'

export default function SuccessStories() {
  const stories = [
    {
      name: 'Oluseye',
      title: 'Business Owner',
      location: 'Lagos',
      testimonial: 'MS Autos helped me find the perfect BMW 7 Series at an unbeatable price. The entire process was smooth and transparent. Highly recommended!',
      rating: 5,
      image: '👩‍💼',
    },
    {
      name: 'Ali Babtunde',
      title: 'Tech Entrepreneur',
      location: 'Abuja',
      testimonial: 'I was skeptical about importing a car, but MS Autos handled everything professionally. My Mercedes arrived in perfect condition. Best decision ever!',
      rating: 5,
      image: '👨‍💼',
    },
    {
      name: 'WP Seyi',
      title: 'Executive',
      location: 'Port Harcourt',
      testimonial: 'The GPS tracker system gives me peace of mind. Excellent customer service and fair pricing. I recommend MS Autos to all my friends.',
      rating: 5,
      image: '👩‍🔬',
    },
    {
      name: 'Emmanuel',
      title: 'Logistics Manager',
      location: 'Ibadan',
      testimonial: 'Fast RC transfer, instant payment - they delivered on every promise. My Toyota Land Cruiser is running perfectly. Thank you MS Autos!',
      rating: 5,
      image: '👨‍💻',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            ⭐ Real Success Stories
          </h2>
          <p className="text-xl text-muted-foreground">
            See what our happy customers have to say about their MS Autos experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((story, index) => (
            <Card 
              key={index}
              className="border-border hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4 text-center">{story.image}</div>
                <h3 className="text-lg font-bold text-foreground">{story.name}</h3>
                <p className="text-sm text-primary font-medium">{story.title}</p>
                <p className="text-xs text-muted-foreground">{story.location}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Stars */}
                <div className="flex justify-center gap-1">
                  {Array(story.rating).fill(null).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                {/* Testimonial */}
                <p className="text-sm text-muted-foreground italic">
                  "{story.testimonial}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
