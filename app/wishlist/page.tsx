'use client'

import { useWishlist } from '@/lib/wishlist-context'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowLeft, Heart, Trash2 } from 'lucide-react'

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist()

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link href="/inventory" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Inventory
          </Link>
          
          <div className="flex flex-col items-center justify-center py-20">
            <Heart className="w-16 h-16 text-muted-foreground mb-4" />
            <h1 className="text-3xl font-bold mb-2">Your Wishlist is Empty</h1>
            <p className="text-muted-foreground mb-8">Browse our inventory and add your favorite cars to your wishlist</p>
            <Link href="/inventory">
              <Button size="lg">Explore Cars</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Link href="/inventory" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Inventory
        </Link>

        <h1 className="text-4xl font-bold mb-8">My Wishlist ({wishlistItems.length})</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map(carId => (
            <Card key={carId} className="overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <span className="text-muted-foreground">Loading car...</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Car ID: {carId}</p>
                  </div>
                  <button
                    onClick={() => removeFromWishlist(carId)}
                    className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <Link href={`/cars/${carId}`}>
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
