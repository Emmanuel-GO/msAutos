'use client'

import { config, whatsappUrl } from '@/lib/config'

export default function FloatingWhatsApp() {
  return (
    <>
      <style>{`
        @keyframes float-bounce {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-10px) translateX(0px);
          }
          50% {
            transform: translateY(-15px) translateX(3px);
          }
          75% {
            transform: translateY(-10px) translateX(-3px);
          }
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
          }
        }
        .floating-whatsapp {
          animation: float-bounce 3s ease-in-out infinite;
        }
        .pulse-ring {
          animation: pulse-glow 2s infinite;
        }
      `}</style>

      <a
        href={whatsappUrl('Hi MS Autos, I need help with vehicle purchase')}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 floating-whatsapp"
        title="Chat with MS Autos on WhatsApp"
      >
        {/* Background Pulse */}
        <div className="absolute inset-0 rounded-full bg-green-500 pulse-ring" />
        
        {/* Main Button */}
        <div className="relative w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:bg-[#20ba5a] transition-colors cursor-pointer">
          <svg viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9">
            <path d="M87.184 25c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 9.349 32.535L26 148.17l30.498-7.999a61.1 61.1 0 0 0 30.666 8.21h.024c33.733 0 61.166-27.423 61.178-61.13.012-16.328-6.349-31.666-17.895-43.21S103.517 25 87.184 25" fill="#fff"/>
            <path d="M122.098 104.705c-1.624-2.083-3.497-2.083-4.06-2.083-1.054 0-2.083.04-3.173.04-1.09 0-2.866-.41-4.368-2.083-1.502-1.673-5.723-5.59-5.723-13.45s5.86-9.854 6.68-11.12c.82-1.265 1.09-2.083.546-3.173-.546-1.09-4.914-11.847-6.734-16.215-1.773-4.26-3.587-3.68-4.914-3.75-1.273-.065-2.73-.079-4.187-.079-1.456 0-3.82.546-5.82 2.73-2 2.183-7.634 7.46-7.634 18.19s7.814 21.1 8.906 22.556c1.09 1.456 15.338 24.38 37.726 33.22 5.27 2.083 9.38 3.33 12.583 4.26 5.29 1.54 10.107 1.323 13.913.8 4.245-.585 13.07-5.34 14.916-10.5 1.845-5.16 1.845-9.58 1.3-10.5-.546-.92-2-1.456-4.187-2.546-2.186-1.09-12.943-6.367-14.94-7.093-1.998-.726-3.45-.546-4.74 1.09" fill="#25D366"/>
          </svg>
        </div>
        
        {/* Label */}
        <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-green-500 text-white px-4 py-2 rounded-lg whitespace-nowrap shadow-lg text-sm font-semibold hidden lg:block">
          Chat with us!
        </div>
      </a>
    </>
  )
}
