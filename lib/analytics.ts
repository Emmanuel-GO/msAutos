// Analytics utilities for GA4 and Meta Pixel tracking

export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams || {})
  }
}

export const trackPageView = (pageName: string, pagePath: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: pageName,
      page_path: pagePath,
    })
  }
}

export const trackCarViewed = (carId: string, carTitle: string, carPrice: number) => {
  trackEvent('view_item', {
    items: [
      {
        item_id: carId,
        item_name: carTitle,
        price: carPrice,
        item_category: 'car',
      },
    ],
  })
  
  // Meta Pixel tracking
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'ViewContent', {
      content_name: carTitle,
      content_ids: [carId],
      content_type: 'vehicle',
      value: carPrice / 1000000, // Convert to millions for display
      currency: 'NGN',
    })
  }
}

export const trackWhatsAppClick = (carTitle: string) => {
  trackEvent('contact', {
    method: 'whatsapp',
    car_name: carTitle,
  })
}

export const trackSearchCars = (filters: Record<string, any>) => {
  trackEvent('search', {
    search_term: filters.brand || 'all',
    filters: JSON.stringify(filters),
  })
}

export const trackAddToWishlist = (carId: string, carTitle: string) => {
  trackEvent('add_to_wishlist', {
    item_id: carId,
    item_name: carTitle,
  })
}

export const trackTradInSubmission = (estimatedValue: number) => {
  trackEvent('generate_lead', {
    currency: 'NGN',
    value: estimatedValue / 1000000,
    lead_type: 'trade_in',
  })

  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'Lead', {
      content_name: 'Trade-In Application',
      value: estimatedValue / 1000000,
      currency: 'NGN',
    })
  }
}

export const trackNewsletterSignup = (email: string) => {
  trackEvent('sign_up', {
    method: 'email',
  })
}

export const trackCalculatorUsed = () => {
  trackEvent('custom_event', {
    event_name: 'calculator_used',
  })
}
