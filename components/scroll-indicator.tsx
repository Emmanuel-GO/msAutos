'use client'

import { useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

export default function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }

    checkDarkMode()

    // Watch for changes to dark mode
    const observer = new MutationObserver(checkDarkMode)
    observer.observe(document.documentElement, { attributes: true })

    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      observer.disconnect()
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  if (!isVisible) {
    return null
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-3 rounded-full transition-all duration-300 hover:scale-110 z-40 ${
        isDark
          ? 'bg-primary hover:bg-primary/90 text-white'
          : 'bg-black hover:bg-black/90 text-white'
      }`}
      title="Scroll to top"
      aria-label="Scroll to top"
    >
      <style>{`
        @keyframes bounce-down {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.7; }
        }
        .scroll-indicator-chevron {
          animation: bounce-down 2s infinite;
        }
      `}</style>
      <ChevronDown className="w-6 h-6 scroll-indicator-chevron transform rotate-180" />
    </button>
  )
}
