import Header from '@/components/header'
import Footer from '@/components/footer'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata = {
  title: 'FAQ | Bright Solution Motors',
  description: 'Frequently asked questions about car purchasing and financing',
}

const faqs = [
  {
    question: 'How can I finance a car?',
    answer:
      'We offer flexible financing options including installment plans. Visit any of our showrooms or contact us on WhatsApp for personalized financing solutions based on your budget.',
  },
  {
    question: 'What is your warranty policy?',
    answer:
      'All vehicles come with a verification of title and ownership. Additional warranty options are available depending on the vehicle and your preferences.',
  },
  {
    question: 'Do you accept trade-ins?',
    answer:
      'Yes, we accept trade-ins! We offer fair market value for your current vehicle. Visit our Trade-In page to learn more.',
  },
  {
    question: 'How are prices determined?',
    answer:
      'Prices are based on market value, condition, mileage, year, and demand. All prices are transparent with no hidden charges.',
  },
  {
    question: 'What documents do I need to purchase a car?',
    answer:
      'You&apos;ll need a valid ID, proof of address, and proof of funds or loan approval. Our team will guide you through the complete process.',
  },
  {
    question: 'Can I schedule a test drive?',
    answer:
      'Absolutely! Contact us via WhatsApp, phone, or email to schedule a test drive. We also offer mobile showroom services in selected areas.',
  },
  {
    question: 'Do you offer after-sales support?',
    answer:
      'Yes, we provide support for maintenance, spare parts, and general inquiries. Our customer service team is available 24/7 on WhatsApp.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers, cash, and installment payments. Payment plans can be customized based on your preference.',
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground">
                Find answers to common questions about our vehicles and services
              </p>
            </div>

            {/* FAQs */}
            <div className="max-w-2xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-border">
                    <AccordionTrigger className="text-foreground hover:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* CTA */}
            <div className="max-w-2xl mx-auto mt-12 text-center bg-primary/5 border border-primary/20 rounded-lg p-8">
              <h3 className="text-xl font-bold text-foreground mb-2">Didn&apos;t find your answer?</h3>
              <p className="text-muted-foreground mb-4">
                Contact our support team on WhatsApp for instant assistance
              </p>
              <a
                href="https://wa.me/2349012345678?text=Hi%20Bright%20Solution%20Motors,%20I%20have%20a%20question..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
              >
                Chat with us
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
