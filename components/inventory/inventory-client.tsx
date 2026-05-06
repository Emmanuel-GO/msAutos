'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,  
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Filter, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { formatPriceCompact } from '@/lib/utils/formatting'
import { supabase } from '@/lib/supabase'

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-inventory" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-inventory)" />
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
function ImageLightbox({
  images,
  initialIndex,
  title,
  onClose,
}: {
  images: string[]
  initialIndex: number
  title: string
  onClose: () => void
}) {
  const [idx, setIdx] = useState(initialIndex)

  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, prev, next])

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition"
        onClick={onClose}
      >
        <X className="w-8 h-8" />
      </button>

      <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        <img
          src={images[idx]}
          alt={`${title} - image ${idx + 1}`}
          className="w-full max-h-[80vh] object-contain rounded-lg"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="flex justify-center gap-2 mt-3">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === idx ? 'bg-white w-5' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </>
        )}

        <p className="text-white text-center mt-3 text-sm opacity-70">
          {title} {images.length > 1 ? `· ${idx + 1} / ${images.length}` : ''}
        </p>
      </div>
    </div>
  )
}

function parseImages(raw: string[] | string | null | undefined): string[] {
  if (!raw) return []
  if (Array.isArray(raw)) return raw.filter(Boolean)
  if (typeof raw === 'string') {
    // Handle Postgres array literal: {"url1","url2"}
    if (raw.startsWith('{')) {
      return raw.slice(1, -1).split(',').map((s) => s.replace(/^"|"$/g, '').trim()).filter(Boolean)
    }
    try { const p = JSON.parse(raw); return Array.isArray(p) ? p.filter(Boolean) : [] }
    catch { return [] }
  }
  return []
}

// Vehicle card image section
function VehicleImage({ vehicle, onPreview }: { vehicle: Vehicle; onPreview: (imgs: string[], idx: number) => void }) {
  // Try both casings since Supabase may return either
  const raw = (vehicle as any).Images ?? (vehicle as any).images
  const images = parseImages(raw)
  const [thumbIdx, setThumbIdx] = useState(0)

  if (images.length === 0) {
    return (
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-medium">{vehicle.name}</p>
          {vehicle.year && <p className="text-sm text-muted-foreground">{vehicle.year}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-48 overflow-hidden group bg-muted">
      <img
        src={images[thumbIdx]}
        alt={vehicle.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
        onClick={() => onPreview(images, thumbIdx)}
      />
      {/* Zoom hint */}
      <button
        onClick={() => onPreview(images, thumbIdx)}
        className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 flex gap-1 p-2 bg-gradient-to-t from-black/60">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setThumbIdx(i) }}
              className={`w-10 h-7 rounded overflow-hidden border-2 transition flex-shrink-0 ${i === thumbIdx ? 'border-white' : 'border-transparent opacity-70'}`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function InventoryClient() {
  const searchParams = useSearchParams()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)
  const [searchName, setSearchName] = useState('')
  const [searchBrand, setSearchBrand] = useState('')
  const [fuelType, setFuelType] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [calcPrice, setCalcPrice] = useState('')
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; title: string } | null>(null)
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 6

  useEffect(() => {
    const brand = searchParams.get('brand')
    if (brand) setSearchBrand(brand)
  }, [searchParams])

  useEffect(() => {
    supabase
      .from('vehicles')
      .select('*')
      .order('id')
      .then(({ data, error }) => {
        if (data && data.length > 0) {
          const sample = data[0]
          console.log('DB sample keys:', Object.keys(sample))
          console.log('Images field value:', sample.Images ?? sample.images ?? 'NOT FOUND')
          console.log('Raw first row:', JSON.stringify(sample))
        }
        if (error) console.error('Supabase error:', error)
        setVehicles(data ?? [])
        setLoading(false)
      })
  }, [])

  const filteredCars = useMemo(() => {
    return vehicles.filter((v) => {
      if (searchName && !v.name.toLowerCase().includes(searchName.toLowerCase())) return false
      if (searchBrand && searchBrand !== 'all' && v.brand !== searchBrand) return false
      if (fuelType && fuelType !== 'all' && v.fuel !== fuelType) return false
      return true
    })
  }, [vehicles, searchName, searchBrand, fuelType])

  const totalPages = Math.ceil(filteredCars.length / PAGE_SIZE)
  const pagedCars = filteredCars.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const uniqueBrands = [...new Set(vehicles.map((v) => v.brand).filter(Boolean))].sort() as string[]
  const uniqueFuelTypes = [...new Set(vehicles.map((v) => v.fuel).filter(Boolean))].sort() as string[]

  useEffect(() => { setPage(1) }, [searchName, searchBrand, fuelType])

  const resetFilters = () => {
    setSearchName('')
    setSearchBrand('')
    setFuelType('')
    setPage(1)
  }

  return (
    <div className="py-12 md:py-16">
      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}

      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Preorder Options & More</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse our curated selection of vehicles available for preorder. See something you like? Reach out on WhatsApp and we'll make it happen — sourced, shipped, and delivered to you.
          </p>
        </div>

        {/* Value Proposition Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-primary/80 text-white p-8 md:p-10 relative">
          <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80)', backgroundSize: 'cover', backgroundPosition: 'center'}} />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              ✦ Why Choose Us
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">
              Every price comes packed with advantages you won't find anywhere else.
            </h2>
            <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6">
              When you buy through us, you're not just getting a car — you're getting a complete ownership experience. Every vehicle comes with a <strong>1-year warranty</strong>, a <strong>free mechanical check-up</strong>, and the unique ability to <strong>upgrade your ride</strong> without suffering the full depreciation hit that comes with buying elsewhere. We protect your investment from day one.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: '🛡️', title: '1-Year Warranty', desc: 'Full coverage on every vehicle we deliver.' },
                { icon: '🔧', title: 'Free Mechanical Check', desc: 'Complimentary inspection on arrival.' },
                { icon: '🔄', title: 'Upgrade Anytime', desc: 'Trade up without full depreciation loss.' },
              ].map((item, i) => (
                <div key={i} className="bg-white/15 rounded-xl p-4">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="font-bold text-sm mb-1">{item.title}</p>
                  <p className="text-white/75 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters sidebar */}
          <div
            className={`lg:col-span-1 ${
              showFilters
                ? 'block fixed inset-0 z-40 bg-background lg:relative lg:z-auto overflow-y-auto'
                : 'hidden lg:block'
            }`}
          >
            <div className="p-6 lg:p-0 bg-card lg:bg-transparent border lg:border-0 rounded-lg">
              <button onClick={() => setShowFilters(false)} className="lg:hidden absolute top-4 right-4">
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold mb-1 mt-8 lg:mt-0">Payment Plan</h3>
              <p className="text-xs text-muted-foreground mb-5">Calculate your 40% deposit and see your balance — then chat us to get started.</p>

              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-2">Vehicle Price (₦)</label>
                <Input
                  type="number"
                  placeholder="Enter vehicle price"
                  value={calcPrice}
                  onChange={(e) => setCalcPrice(e.target.value)}
                />
              </div>

              {calcPrice && Number(calcPrice) > 0 && (
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 mb-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Vehicle Price</span>
                    <span className="text-sm font-semibold text-foreground">₦{Number(calcPrice).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Initial Deposit (40%)</span>
                    <span className="text-sm font-bold text-primary">₦{(Number(calcPrice) * 0.4).toLocaleString()}</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Balance on Delivery</span>
                    <span className="text-sm font-bold text-foreground">₦{(Number(calcPrice) * 0.6).toLocaleString()}</span>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-3 text-xs text-primary font-medium text-center">
                    Pay 40% now · Balance due on arrival
                  </div>
                </div>
              )}

              <a
                href="https://wa.me/message/FQT4TCARNMRKE1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-3 px-4 rounded-lg transition text-sm"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Chat Us to Order
              </a>

              <div className="mt-6 pt-5 border-t border-border">
                <h4 className="text-sm font-bold text-foreground mb-3">Filter Vehicles</h4>
                <div className="mb-4">
                  <label className="block text-xs font-medium text-foreground mb-1.5">Car Name</label>
                  <Input
                    type="text"
                    placeholder="e.g., BYD Han, Roewe i5"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-medium text-foreground mb-1.5">Brand</label>
                  <Select value={searchBrand} onValueChange={setSearchBrand}>
                    <SelectTrigger><SelectValue placeholder="All brands" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All brands</SelectItem>
                      {uniqueBrands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-medium text-foreground mb-1.5">Fuel Type</label>
                  <Select value={fuelType} onValueChange={setFuelType}>
                    <SelectTrigger><SelectValue placeholder="All fuels" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All fuels</SelectItem>
                      {uniqueFuelTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={resetFilters} variant="outline" className="w-full text-xs">
                  Reset Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Vehicle grid */}
          <div className="lg:col-span-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 mb-6 p-3 bg-card border border-border rounded-lg"
            >
              <Filter className="w-4 h-4" />
              Show Filters
            </button>

            <p className="text-muted-foreground mb-6">
              Showing {Math.min((page - 1) * PAGE_SIZE + 1, filteredCars.length)}–{Math.min(page * PAGE_SIZE, filteredCars.length)} of {filteredCars.length} vehicles
            </p>

            {loading ? (
              <div className="text-center py-12 text-muted-foreground">Loading vehicles...</div>
            ) : filteredCars.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pagedCars.map((v) => {
                  const images = parseImages((v as any).Images ?? (v as any).images)
                  return (
                    <Card key={v.id} className="hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                      <VehicleImage
                        vehicle={v}
                        onPreview={(imgs, idx) => setLightbox({ images: imgs, index: idx, title: v.name })}
                      />

                      <CardContent className="flex-1 p-6 flex flex-col">
                        <div className="mb-4 flex-1">
                          <h3 className="text-lg font-bold text-foreground mb-1">{v.brand ?? v.name}</h3>
                          <p className="text-sm font-medium text-muted-foreground mb-2">{v.name}</p>
                          {v.description && (
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{v.description}</p>
                          )}
                          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                            {v.transmission && <div><span className="font-medium">Transmission:</span> {v.transmission}</div>}
                            {v.fuel && <div><span className="font-medium">Fuel:</span> {v.fuel}</div>}
                            {v.engine && <div className="col-span-2"><span className="font-medium">Engine:</span> {v.engine}</div>}
                          </div>
                        </div>

                        <div className="border-t border-border pt-4 mb-4">
                          <p className="text-2xl font-bold text-primary">
                            {v.price != null ? formatPriceCompact(v.price) : 'Price on request'}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
                            <Link href={`/cars/${v.id}`}>View Details</Link>
                          </Button>
                          <Button size="icon" variant="outline" title="Add to wishlist">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="outline"
                            title="Inquire on WhatsApp"
                            onClick={() => window.open(`https://wa.me/message/FQT4TCARNMRKE1`, '_blank')}
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      disabled={page === 1}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                      .reduce<(number | '...')[]>((acc, p, i, arr) => {
                        if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push('...')
                        acc.push(p)
                        return acc
                      }, [])
                      .map((p, i) =>
                        p === '...' ? (
                          <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">…</span>
                        ) : (
                          <Button
                            key={p}
                            variant={page === p ? 'default' : 'outline'}
                            size="sm"
                            className="w-9"
                            onClick={() => { setPage(p as number); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                          >
                            {p}
                          </Button>
                        )
                      )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      disabled={page === totalPages}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No vehicles match your filters</p>
                <Button onClick={resetFilters} variant="outline" className="mt-4">Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
