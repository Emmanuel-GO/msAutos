import Header from '@/components/header'
import Footer from '@/components/footer'
import CarDetailClient from '@/components/cars/car-detail-client'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return {
    title: `Vehicle Details | Bright Solution Motors`,
    description: 'View details and specifications for this premium vehicle',
  }
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <CarDetailClient slug={slug} />
      </main>
      <Footer />
    </div>
  )
}
