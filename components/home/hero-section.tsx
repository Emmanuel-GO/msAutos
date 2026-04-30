'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

const heroImages = [
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=90',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=90',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=90',
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=90',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1600&q=90',
]

export default function HeroSection() {
  const router = useRouter()
  const [brand, setBrand] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % heroImages.length)
        setFading(false)
      }, 600)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (brand) params.append('brand', brand)
    if (maxPrice) params.append('maxPrice', maxPrice)
    router.push(`/inventory${params.toString() ? '?' + params.toString() : ''}`)
  }

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={heroImages[current]}
          alt="Premium luxury car"
          className={`w-full h-full object-cover transition-opacity duration-700 ${fading ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20 md:py-32">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 drop-shadow-lg">
              Find Your Perfect Car
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 drop-shadow-md max-w-xl mx-auto">
              Premium vehicles. Flexible payment plans. Full importation services — from sourcing to your doorstep.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-12 backdrop-blur-sm bg-black/25 rounded-xl p-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
                <p className="text-sm md:text-base text-gray-300">Cars in Stock</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
                <p className="text-sm md:text-base text-gray-300">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
                <p className="text-sm md:text-base text-gray-300">Support</p>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="bg-card/95 backdrop-blur-sm rounded-xl shadow-2xl p-6 md:p-8 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Brand</label>
                <Input
                  type="text"
                  placeholder="e.g., Toyota, BMW"
                  className="bg-input border-border"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Max Price (₦)</label>
                <Input
                  type="number"
                  placeholder="e.g., 5000000"
                  className="bg-input border-border"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch} className="w-full bg-primary hover:bg-primary/90">
                  <Search className="w-4 h-4 mr-2" />
                  Search Cars
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
