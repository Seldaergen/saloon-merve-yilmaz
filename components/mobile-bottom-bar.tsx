"use client"

import { Phone, MessageCircle, MapPin } from "lucide-react"

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/20 bg-foreground text-background lg:hidden">
      <div
        className="grid grid-cols-3 divide-x divide-background/15"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a
          href="https://wa.me/905443031918"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-16 flex-col items-center justify-center py-3 transition-colors duration-300 hover:bg-white/5"
        >
          <MessageCircle className="mb-1 h-5 w-5" />
          <span className="text-[11px] font-medium">WhatsApp</span>
        </a>

        <a
          href="tel:+905443031918"
          className="flex min-h-16 flex-col items-center justify-center py-3 transition-colors duration-300 hover:bg-white/5"
        >
          <Phone className="mb-1 h-5 w-5" />
          <span className="text-[11px] font-medium">Ara</span>
        </a>

        <a
          href="https://maps.google.com/?q=Mersin+Yenisehir+Bahcelievler"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-16 flex-col items-center justify-center py-3 transition-colors duration-300 hover:bg-white/5"
        >
          <MapPin className="mb-1 h-5 w-5" />
          <span className="text-[11px] font-medium">Konum</span>
        </a>
      </div>
    </div>
  )
}