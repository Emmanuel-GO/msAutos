'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heart, Share2, ChevronLeft, ChevronRight, Zap, Fuel, Settings, ZoomIn, X as XIcon } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import InstallmentCalculator from '@/components/cars/installment-calculator'
import { formatPrice } from '@/lib/utils/formatting'
import { whatsappUrl } from '@/lib/config'

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-grad-detail" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-grad-detail)" />
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff" />
    </svg>
  )
}

interface Vehicle {
  id: number
  name: string
  brand: string | null
  price: number | null
  description: string | null
  engine: string | null
  fuel: string | null
  transmission: string | null
  year: number | null
  key_features: string | null
  Images: string[] | string | null
}

function parseImages(raw: string[] | string | null | undefined): string[] {
  if (!raw) return []
  if (Array.isArray(raw)) return raw.filter(Boolean)
  try { const parsed = JSON.parse(raw); return Array.isArray(parsed) ? parsed.filter(Boolean) : [] }
  catch { return [] }
}

export default function CarDetailClient({ slug }: { slug: string }) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(true)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeImg, setActiveImg] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    supabase
      .from('vehicles')
      .select('*')
      .eq('id', slug)
      .single()
      .then(({ data }) => {
        setVehicle(data)
        setLoading(false)
      })
  }, [slug])

  const images: string[] = parseImages(vehicle?.Images)

  const prevImg = useCallback(() => setActiveImg((i) => (i - 1 + images.length) % images.length), [images.length])
  const nextImg = useCallback(() => setActiveImg((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowLeft') prevImg()
      if (e.key === 'ArrowRight') nextImg()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxOpen, prevImg, nextImg])

  if (loading) {
    return <div className="py-16 text-center text-muted-foreground">Loading vehicle details...</div>
  }

  if (!vehicle) {
    return (
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Vehicle Not Found</h1>
          <p className="text-muted-foreground mb-8">The vehicle you&apos;re looking for is not available.</p>
          <Button asChild>
            <Link href="/inventory">Back to Inventory</Link>
          </Button>
        </div>
      </div>
    )
  }

  const features = vehicle.key_features
    ? vehicle.key_features.split('\n').filter((l) => l.trim().startsWith('✓')).map((l) => l.replace('✓', '').trim())
    : []

  return (
    <div className="py-12 md:py-16">
      {/* Lightbox */}
      {lightboxOpen && images.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button className="absolute top-4 right-4 text-white hover:text-gray-300 transition" onClick={() => setLightboxOpen(false)}>
            <XIcon className="w-8 h-8" />
          </button>
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[activeImg]}
              alt={`${vehicle.name} - ${activeImg + 1}`}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
            {images.length > 1 && (
              <>
                <button onClick={prevImg} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImg} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition">
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="flex justify-center gap-2 mt-4">
                  {images.map((_, i) => (
                    <button key={i} onClick={() => setActiveImg(i)} className={`h-2 rounded-full transition-all ${i === activeImg ? 'bg-white w-6' : 'bg-white/40 w-2'}`} />
                  ))}
                </div>
              </>
            )}
            <p className="text-white/60 text-center text-sm mt-2">{vehicle.name}{images.length > 1 ? ` · ${activeImg + 1} / ${images.length}` : ''}</p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/inventory" className="flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" />
              Back to Inventory
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            {images.length > 0 ? (
              <div className="mb-8">
                {/* Main image */}
                <div
                  className="relative rounded-xl overflow-hidden h-80 bg-muted cursor-zoom-in group"
                  onClick={() => setLightboxOpen(true)}
                >
                  <img
                    src={images[activeImg]}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition">
                    <ZoomIn className="w-5 h-5" />
                  </button>
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); prevImg() }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); nextImg() }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                        {activeImg + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>
                {/* Thumbnail strip */}
                {images.length > 1 && (
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition ${i === activeImg ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-80 flex items-center justify-center mb-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{vehicle.name}</p>
                  {vehicle.year && <p className="text-muted-foreground mt-1">{vehicle.year}</p>}
                </div>
              </div>
            )}

            <Tabs defaultValue="overview" className="mb-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardContent className="pt-6">
                    {vehicle.description ? (
                      vehicle.description.split('\n').map((line, i) => (
                        <p key={i} className="text-muted-foreground mb-2">{line}</p>
                      ))
                    ) : (
                      <p className="text-muted-foreground">No description available.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="specs">
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {vehicle.engine && (
                        <div className="flex items-start gap-4">
                          <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-medium text-foreground">Engine</p>
                            <p className="text-muted-foreground">{vehicle.engine}</p>
                          </div>
                        </div>
                      )}
                      {vehicle.fuel && (
                        <div className="flex items-start gap-4">
                          <Fuel className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-medium text-foreground">Fuel Type</p>
                            <p className="text-muted-foreground">{vehicle.fuel}</p>
                          </div>
                        </div>
                      )}
                      {vehicle.transmission && (
                        <div className="flex items-start gap-4">
                          <Settings className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-medium text-foreground">Transmission</p>
                            <p className="text-muted-foreground">{vehicle.transmission}</p>
                          </div>
                        </div>
                      )}
                      {vehicle.year && (
                        <div className="flex items-start gap-4">
                          <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-medium text-foreground">Year</p>
                            <p className="text-muted-foreground">{vehicle.year}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features">
                <Card>
                  <CardContent className="pt-6">
                    {features.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {features.map((f, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">{f}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No features listed.</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-2">Price</p>
                <p className="text-4xl font-bold text-primary mb-6">
                  {vehicle.price != null ? formatPrice(vehicle.price) : 'Price on request'}
                </p>

                <div className="space-y-3 mb-6">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <a
                      href={whatsappUrl(`I am interested in the ${vehicle.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Inquire on WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/contact">Request More Info</Link>
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => setIsWishlisted(!isWishlisted)}>
                    <Heart className={`w-4 h-4 mr-1 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
                    Wishlist
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1">
                    <Share2 className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>

            {vehicle.price != null && <InstallmentCalculator price={vehicle.price} />}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Questions?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground">Need more information? Get in touch with our sales team.</p>
                  <div>
                    <p className="font-medium text-foreground mb-1">Phone</p>
                    <a href="tel:+2349012345678" className="text-primary hover:underline">+234 901 234 5678</a>
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1">Email</p>
                    <a href="mailto:info@brightsolutionmotors.com" className="text-primary hover:underline">
                      info@brightsolutionmotors.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
