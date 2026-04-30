import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { config, whatsappUrl } from '@/lib/config'

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="wa-footer" x1="85.915" x2="86.535" y1="32.567" y2="137.092" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#57d163" />
          <stop offset="1" stopColor="#23b33a" />
        </linearGradient>
      </defs>
      <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="url(#wa-footer)" />
      <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#fff" />
    </svg>
  )
}

export function Footer() {
  return <FooterContent />
}

function FooterContent() {
  const currentYear = new Date().getFullYear()
  const phoneNum = '+2349012345678'
  const emailAddr = 'info@brightsolutionmotors.com'

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <h3 className="font-bold text-lg text-background mb-1">MS</h3>
              <p className="font-bold text-lg text-background">MS AUTOS</p>
            </div>
            <p className="text-background/70 text-sm mb-4">
              Premium luxury vehicles with guaranteed best prices, fast RC transfer, and instant payment. Your trusted dealership.
            </p>
            <div className="flex gap-4">
              <a
                href={whatsappUrl()}
                className="text-background/70 hover:text-background transition"
                title="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={`tel:${phoneNum}`}
                className="text-background/70 hover:text-background transition"
                title="Call us"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${emailAddr}`}
                className="text-background/70 hover:text-background transition"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <nav className="space-y-2">
              <div>
                <Link href="/" className="text-background/70 hover:text-background transition">
                  Home
                </Link>
              </div>
              <div>
                <Link href="/inventory" className="text-background/70 hover:text-background transition">
                  Vehicles
                </Link>
              </div>
              <div>
                <Link href="/services" className="text-background/70 hover:text-background transition">
                  Services
                </Link>
              </div>
              <div>
                <Link href="/blog" className="text-background/70 hover:text-background transition">
                  Blog
                </Link>
              </div>
              <div>
                <Link href="/about" className="text-background/70 hover:text-background transition">
                  About Us
                </Link>
              </div>
            </nav>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-bold text-lg mb-6">Information</h3>
            <nav className="space-y-2">
              <div>
                <Link href="/faq" className="text-background/70 hover:text-background transition">
                  FAQ
                </Link>
              </div>
              <div>
                <Link href="/contact" className="text-background/70 hover:text-background transition">
                  Contact Us
                </Link>
              </div>
              <div>
                <Link href="/privacy" className="text-background/70 hover:text-background transition">
                  Privacy Policy
                </Link>
              </div>
              <div>
                <Link href="/terms" className="text-background/70 hover:text-background transition">
                  Terms of Service
                </Link>
              </div>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-background/70">Phone</p>
                  <a href={`tel:${phoneNum}`} className="hover:text-primary transition">
                    +234 901 234 5678
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-background/70">Email</p>
                  <a href={`mailto:${emailAddr}`} className="hover:text-primary transition">
                    {emailAddr}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-sm text-background/70">Location</p>
                  <p>Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/70">
          <p>&copy; {currentYear} {config.brandName}. All rights reserved.</p>
          <p>Premium luxury vehicles. Best prices. Fast RC transfer. Instant payment.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
