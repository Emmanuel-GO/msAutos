'use client'

import { createContext, useContext, useState, useCallback } from 'react'

type WishlistContextType = {
  wishlistItems: string[]
  addToWishlist: (carId: string) => void
  removeFromWishlist: (carId: string) => void
  isInWishlist: (carId: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wishlist')
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const addToWishlist = useCallback((carId: string) => {
    setWishlistItems(prev => {
      if (prev.includes(carId)) return prev
      const updated = [...prev, carId]
      localStorage.setItem('wishlist', JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeFromWishlist = useCallback((carId: string) => {
    setWishlistItems(prev => {
      const updated = prev.filter(id => id !== carId)
      localStorage.setItem('wishlist', JSON.stringify(updated))
      return updated
    })
  }, [])

  const isInWishlist = useCallback((carId: string) => {
    return wishlistItems.includes(carId)
  }, [wishlistItems])

  return (
    <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return context
}
