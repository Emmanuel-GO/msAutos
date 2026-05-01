'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Heart, Moon, Sun } from 'lucide-react'
import { useState, useEffect } from 'react'
import { config, whatsappUrl } from '@/lib/config'
import Image from 'next/image'

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-grad-header" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163"/>
          <stop offset="1" stopColor="#23b33a"/>
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-grad-header)"/>
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff"/>
    </svg>
  )
}

export function Header() {
  return <HeaderContent />
}

function HeaderContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Default is light mode — only go dark if explicitly saved
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    document.documentElement.classList.toggle('dark', savedDarkMode)
    setDarkMode(savedDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const html = document.documentElement
    const newDarkMode = !darkMode
    html.classList.toggle('dark', newDarkMode)
    localStorage.setItem('darkMode', newDarkMode.toString())
    setDarkMode(newDarkMode)
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Animated Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-8px); }
            }
            @keyframes bounce {
              0%, 100% { transform: rotate(0deg); }
              50% { transform: rotate(5deg); }
            }
            .animate-float {
              animation: float 3s ease-in-out infinite;
            }
            .animate-bounce-logo {
              animation: bounce 2s ease-in-out infinite;
            }
          `}</style>
          <div className="w-12 h-12 relative flex-shrink-0 animate-float">
            <Image
              src={config.logo}
              alt={config.brandName}
              width={48}
              height={48}
              className="object-contain animate-bounce-logo mix-blend-multiply dark:mix-blend-screen"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-lg text-foreground block">{config.brandName}</span>
            <span className="text-xs text-muted-foreground">{config.tagline}</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/inventory" className="text-foreground hover:text-primary transition">
            Vehicles
          </Link>
          <Link href="/services" className="text-foreground hover:text-primary transition">
            Services
          </Link>
          <Link href="/blog" className="text-foreground hover:text-primary transition">
            Blog
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition">
            About
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition">
            Contact
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* China Market Button */}
          <Button asChild size="sm" className="hidden md:inline-flex bg-red-600 hover:bg-red-700 text-white font-semibold">
            <Link href="/inventory">🇨🇳 China Market</Link>
          </Button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 hover:bg-muted rounded-lg transition"
            title="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-foreground" />
            ) : (
              <Moon className="w-5 h-5 text-foreground" />
            )}
          </button>

          <Link
            href="/wishlist"
            className="p-2 hover:bg-muted rounded-lg transition hidden sm:block"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 text-foreground" />
          </Link>

          {/* WhatsApp */}
          <a
            href={whatsappUrl('Hi, I need assistance with your vehicles')}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-muted rounded-lg transition hidden sm:flex items-center"
            title="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/inventory" className="text-foreground hover:text-primary py-2">
              Vehicles
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary py-2">
              Services
            </Link>
            <Link href="/blog" className="text-foreground hover:text-primary py-2">
              Blog
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary py-2">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary py-2">
              Contact
            </Link>
            <Link href="/inventory" className="text-red-600 font-semibold hover:text-red-700 py-2">
              🇨🇳 China Market
            </Link>
            <a
              href={whatsappUrl('Hi, I need assistance with your vehicles')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary py-2"
            >
              WhatsApp Support
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
