'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Filter, X } from 'lucide-react'
import Link from 'next/link'
import { formatPriceCompact } from '@/lib/utils/formatting'
import { useState } from 'react'

// WhatsApp Icon SVG Component
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378l-.361.214-3.741-.982.998 3.645-.235.374a9.86 9.86 0 001.51 5.748c2.354 3.537 6.201 5.538 10.121 5.538 2.752 0 5.298-.779 7.541-2.257l.384-.214 3.688 1.012-.96-3.508.231-.383a9.87 9.87 0 00-1.519-5.833 9.88 9.88 0 00-8.385-4.369z"/>
    </svg>
  )
}

interface ChinaCar {
  id: string
  title: string
  price: number
  description: string
  image?: string
}

// Placeholder cars from China - User will upload real data later
const CHINA_CARS: ChinaCar[] = [
  {
    id: 'china-1',
    title: 'China Sedan Premium',
    price: 3500000,
    description: 'High-quality sedan imported directly from China manufacturers',
  },
  {
    id: 'china-2',
    title: 'China SUV 7-Seater',
    price: 5200000,
    description: 'Spacious family SUV with modern features',
  },
  {
    id: 'china-3',
    title: 'China Compact Car',
    price: 2800000,
    description: 'Fuel-efficient compact vehicle for city driving',
  },
  {
    id: 'china-4',
    title: 'China Truck Commercial',
    price: 8500000,
    description: 'Heavy-duty commercial vehicle for business',
  },
]

export default function InventoryChinaClient() {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">China Vehicles</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Premium quality vehicles imported directly from China. Best prices in Nigeria.
          </p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/inventory">View Local Inventory</Link>
          </Button>
        </div>

        {/* Notice */}
        <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800 mb-12">
          <CardContent className="p-6">
            <p className="text-blue-900 dark:text-blue-100">
              📦 <strong>Coming Soon:</strong> We are curating the best selection of vehicles from China. Check back soon for our full inventory with real vehicle listings and photos.
            </p>
          </CardContent>
        </Card>

        {/* Cars Grid */}
        <div>
          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {CHINA_CARS.length} sample vehicles
          </p>

          {/* Cars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHINA_CARS.map((car) => (
              <Card key={car.id} className="hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                {/* Car Image Placeholder */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-4xl mb-2">🚗</p>
                    <p className="text-muted-foreground text-sm">Image Coming Soon</p>
                  </div>
                </div>

                <CardContent className="flex-1 p-6 flex flex-col">
                  <div className="mb-4 flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-2">{car.title}</h3>
                    <p className="text-sm text-muted-foreground">{car.description}</p>
                  </div>

                  {/* Price */}
                  <div className="border-t border-border pt-4 mb-4">
                    <p className="text-2xl font-bold text-primary">{formatPriceCompact(car.price)}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-primary hover:bg-primary/90">
                      Request Info
                    </Button>
                    <Button
                      size="icon"
                      variant="outline"
                      title="Inquire on WhatsApp"
                      onClick={() => {
                        window.open(`https://wa.me/2349012345678?text=I%20am%20interested%20in%20the%20${car.title}%20from%20China%20vehicles`, '_blank')
                      }}
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-muted rounded-lg p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Looking for Specific Vehicle?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let us know what you're looking for and we'll find the perfect vehicle for you from China's best manufacturers and dealers.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90"
              onClick={() => {
                window.open('https://wa.me/2349012345678?text=I%20would%20like%20to%20request%20a%20specific%20vehicle%20from%20China', '_blank')
              }}
            >
              Chat with Our Team
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
