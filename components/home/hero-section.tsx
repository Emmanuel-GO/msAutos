'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

const heroImages = [
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=90',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=90',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=90',
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=90',
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1600&q=90',
]

export default function HeroSection() {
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
            className={`h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/40 w-2'}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 drop-shadow-lg">
            Find Your Perfect Car
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 drop-shadow-md max-w-xl mx-auto">
            Premium vehicles. Flexible payment plans. Full importation services — from sourcing to your doorstep.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 text-base shadow-lg">
              <Link href="/inventory">🇨🇳 China Market</Link>
            </Button>
            <Button asChild size="lg" className="bg-white hover:bg-gray-100 text-gray-900 font-bold px-8 py-4 text-base shadow-lg">
              <Link href="/us-market">🌍 US Market</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 backdrop-blur-sm bg-black/25 rounded-xl p-6 max-w-xl mx-auto">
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
      </div>
    </section>
  )
}
