'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { formatPriceCompact } from '@/lib/utils/formatting'

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-featured" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-featured)" />
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff" />
    </svg>
  )
}

interface Car {
  id: string
  title: string
  slug: string
  brand: string
  model: string
  year: number
  price: number
  short_description: string
  image?: string
}

export default function FeaturedCars() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For now, show placeholder cars. Once database is set up, fetch from API
    const placeholderCars = [
      {
        id: '1',
        title: '2022 BMW X5 Premium',
        slug: '2022-bmw-x5-premium',
        brand: 'BMW',
        model: 'X5',
        year: 2022,
        price: 18500000,
        short_description: 'Luxury SUV with premium features',
        image: '/placeholder-car-1.jpg',
      },
      {
        id: '2',
        title: '2023 Mercedes-Benz C-Class',
        slug: '2023-mercedes-c-class',
        brand: 'Mercedes-Benz',
        model: 'C-Class',
        year: 2023,
        price: 22000000,
        short_description: 'Sleek sedan with advanced technology',
        image: '/placeholder-car-2.jpg',
      },
      {
        id: '3',
        title: '2021 Toyota Land Cruiser',
        slug: '2021-toyota-land-cruiser',
        brand: 'Toyota',
        model: 'Land Cruiser',
        year: 2021,
        price: 16500000,
        short_description: 'Reliable SUV for any terrain',
        image: '/placeholder-car-3.jpg',
      },
      {
        id: '4',
        title: '2023 Lexus RX 350',
        slug: '2023-lexus-rx-350',
        brand: 'Lexus',
        model: 'RX 350',
        year: 2023,
        price: 24000000,
        short_description: 'Premium luxury crossover SUV',
        image: '/placeholder-car-4.jpg',
      },
      {
        id: '5',
        title: '2022 Honda Accord',
        slug: '2022-honda-accord',
        brand: 'Honda',
        model: 'Accord',
        year: 2022,
        price: 9500000,
        short_description: 'Reliable midsize sedan',
        image: '/placeholder-car-5.jpg',
      },
      {
        id: '6',
        title: '2023 Range Rover Evoque',
        slug: '2023-range-rover-evoque',
        brand: 'Range Rover',
        model: 'Evoque',
        year: 2023,
        price: 28000000,
        short_description: 'Stylish luxury compact SUV',
        image: '/placeholder-car-6.jpg',
      },
    ]
    setCars(placeholderCars)
    setLoading(false)
  }, [])



  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Vehicles</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked selection of premium cars available now
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading cars...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {cars.map((car) => (
                <Card
                  key={car.id}
                  className="hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
                >
                  {/* Car Image */}
                  <div className="relative bg-muted h-48 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                      <div className="text-center">
                        <p className="text-muted-foreground">{car.brand} {car.model}</p>
                        <p className="text-sm text-muted-foreground">{car.year}</p>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  </div>

                  {/* Car Details */}
                  <CardContent className="flex-1 p-6 flex flex-col">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-foreground">{car.title}</h3>
                      <p className="text-muted-foreground text-sm">{car.short_description}</p>
                    </div>

                    <div className="mb-6 flex-1">
                      <p className="text-2xl font-bold text-primary">{formatPriceCompact(car.price)}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
                        <Link href={`/cars/${car.slug}`}>View Details</Link>
                      </Button>
                      <Button size="icon" variant="outline" title="Add to wishlist">
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        asChild
                        title="Inquire on WhatsApp"
                      >
                        <a
                          href={`https://wa.me/2349012345678?text=I%20am%20interested%20in%20the%20${car.year}%20${car.brand}%20${car.model}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/inventory">View All Vehicles</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
