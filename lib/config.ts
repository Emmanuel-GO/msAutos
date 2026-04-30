// Application Configuration
// Update WhatsApp number in .env.local: NEXT_PUBLIC_WHATSAPP_NUMBER=234xxxxx

export const config = {
  // Brand
  brandName: 'MS AUTOS',
  brandShort: 'MS',
  tagline: 'GOOD ENGINES, SMOOTH RIDES',
  logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-yS0Ye247wVq9W8pkC8YvbIrUucMcz0.png',
  
  // Contact
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2349012345678',
  email: 'info@msautos.com',
  phone: '+234 (0) 901 234 5678',
  
  // Social
  socialLinks: {
    facebook: 'https://facebook.com/msautos',
    twitter: 'https://twitter.com/msautos',
    instagram: 'https://instagram.com/msautos',
  },
  
  // Business Info
  established: 2018,
  aboutText: 'MS AUTOS is your trusted luxury vehicle dealer. We specialize in importing premium cars from the United States and China, offering the best prices, fast RC transfer, and instant payment options.',
}

export const whatsappUrl = (message?: string) => {
  const baseUrl = `https://wa.me/${config.whatsappNumber}`
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`
  }
  return baseUrl
}
