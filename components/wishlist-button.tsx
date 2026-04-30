'use client'

import { useWishlist } from '@/lib/wishlist-context'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface WishlistButtonProps {
  carId: string
  variant?: 'default' | 'outline' | 'ghost'
}

export function WishlistButton({ carId, variant = 'outline' }: WishlistButtonProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const inWishlist = isInWishlist(carId)

  const handleClick = () => {
    if (inWishlist) {
      removeFromWishlist(carId)
    } else {
      addToWishlist(carId)
    }
  }

  return (
    <Button
      variant={variant}
      size="icon"
      onClick={handleClick}
      className={inWishlist ? 'text-red-500' : ''}
      title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
    </Button>
  )
}
