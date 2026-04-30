import Header from '@/components/header'
import Footer from '@/components/footer'
import InventoryClient from '@/components/inventory/inventory-client'

export const metadata = {
  title: 'Vehicle Inventory | Mikayp Shopify Autos',
  description: 'Browse luxury vehicles at best prices. Find your dream car with fast RC transfer and instant payment options.',
}

export default function InventoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <InventoryClient />
      </main>
      <Footer />
    </div>
  )
}
