import Header from '@/components/header'
import Footer from '@/components/footer'
import { Award, Users, Heart } from 'lucide-react'

export const metadata = {
  title: 'About Us | MS Autos',
  description: 'Learn about MS Autos - Nigeria\'s trusted premium car dealership',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Hero */}
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About MS Autos
              </h1>
              <p className="text-xl text-muted-foreground">
                Nigeria's most trusted premium car dealership, committed to delivering excellence in
                every transaction.
              </p>
            </div>

            {/* Story */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="bg-card border border-border rounded-lg p-8 md:p-12 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Journey</h2>
                <p className="text-muted-foreground mb-4">
                  MS Autos was founded with a vision to revolutionize the automotive industry in Nigeria. Starting from humble beginnings, we&apos;ve grown into one of the most trusted premium car dealerships in the country. Our journey spans over 5 years of dedicated service, building lasting relationships with thousands of satisfied customers across Nigeria.
                </p>
                <p className="text-muted-foreground mb-4">
                  Every vehicle in our inventory is carefully selected, thoroughly inspected, and verified to ensure our customers receive nothing but the best. We don&apos;t just sell cars; we provide complete solutions to your transportation needs, including end-to-end importation services, GPS tracking systems, and professional advisory services.
                </p>
              </div>

              {/* CEO Section */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Meet Our CEO: Oluwajunwonlo</h2>
                    <p className="text-muted-foreground mb-4">
                      Oluwajunwonlo is the visionary founder and CEO of MS Autos. With a passion for excellence and deep industry knowledge, he has transformed MS Autos into a beacon of trust and professionalism in the Nigerian automotive sector.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      Starting with a small garage and a big dream, Oluwajunwonlo identified a critical gap in Nigeria's automotive market: the need for transparency, quality, and customer-centric service. His leadership has guided MS Autos through remarkable growth, establishing partnerships with international suppliers and developing innovative services like our advanced GPS tracking system.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      Under his strategic direction, MS Autos has expanded from a single location to become a comprehensive automotive solution provider, offering vehicle sourcing, importation services, advisory consulting, and complete customer support. His commitment to integrity and customer satisfaction remains the driving force behind every decision at MS Autos.
                    </p>
                    <p className="text-muted-foreground font-semibold">
                      Oluwajunwonlo believes that business success is built on trust, and MS Autos' growing reputation stands as testament to that philosophy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Registration & Certifications */}
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-8 md:p-12 mt-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">Official Registration</h2>
                <p className="text-muted-foreground mb-4">
                  MS Autos is a fully registered and licensed automotive dealership operating in Nigeria. We comply with all regulatory requirements set by the Federal Road Safety Corps (FRSC), the National Automotive Council, and local state authorities.
                </p>
                <p className="text-muted-foreground mb-4">
                  Our commitment to legal compliance, transparent business practices, and customer protection standards ensure that every transaction is secure, lawful, and protected by appropriate regulations.
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-muted-foreground">Licensed Automotive Dealer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-muted-foreground">FRSC Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-muted-foreground">Tax Registered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-muted-foreground">Insurance Verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Quality First</h3>
                <p className="text-muted-foreground">
                  Every vehicle meets our rigorous quality standards before reaching our customers.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Customer Focus</h3>
                <p className="text-muted-foreground">
                  Your satisfaction is our top priority. We&apos;re here to support you every step of the way.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Integrity</h3>
                <p className="text-muted-foreground">
                  Honest dealings and transparent pricing are the foundation of our business.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-primary text-primary-foreground rounded-lg p-12 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-4xl font-bold mb-2">5+</p>
                  <p className="text-primary-foreground/80">Years in Business</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">100+</p>
                  <p className="text-primary-foreground/80">Happy Customers</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">100+</p>
                  <p className="text-primary-foreground/80">Vehicles Sold</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
