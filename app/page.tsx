import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search, MessageCircle, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HeroSection from '@/components/home/hero-section'
import FeaturedCars from '@/components/home/featured-cars'
import WhyChooseUs from '@/components/home/why-choose-us'
import NewsletterSection from '@/components/home/newsletter-section'
import AdvisoryServices from '@/components/home/advisory-services'
import OurEdge from '@/components/home/our-edge'
import SuccessStories from '@/components/home/success-stories'
import VehicleProblems from '@/components/home/vehicle-problems'
import CarTrackers from '@/components/home/car-trackers'
import FloatingWhatsApp from '@/components/floating-whatsapp'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-4">
        {/* Hero Section */}
        <HeroSection />

        {/* Advisory Services Section */}
        <AdvisoryServices />

        {/* Our Edge Section */}
        <OurEdge />

        {/* Success Stories Section */}
        <SuccessStories />

        {/* Vehicle Problems Section */}
        <VehicleProblems />

        {/* Car Trackers Section */}
        <CarTrackers />

        {/* Featured Cars Section */}
        <FeaturedCars />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Find Your Dream Car?</h2>
              <p className="text-lg mb-8 opacity-90">
                Browse our full inventory or chat with us on WhatsApp for personalized assistance
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  <Link href="/inventory">Browse Inventory</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <a
                    href="https://wa.me/2349012345678?text=Hi%20MS%20Autos,%20I%20am%20interested%20in%20your%20vehicles."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <NewsletterSection />
      </div>

      <Footer />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp />
    </main>
  )
}
