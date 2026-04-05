"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.03] animate-hero-zoom"
        style={{
          backgroundImage: "url('/hero-salon.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/30 to-black/55" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl justify-center px-4 pt-32 pb-16 text-center sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.28em] text-white/75 sm:text-sm">
            Saloon Merve Yılmaz · Mersin
          </p>

          <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-white text-balance sm:text-5xl lg:text-7xl">
            Saçınızı Baştan
            <span className="block">Yaratıyoruz</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl text-pretty">
            Keratin bakım, mikro kaynak ve profesyonel renklendirme ile
            sağlıklı, güçlü ve etkileyici saç dönüşümleri.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-w-55 bg-primary px-8 py-6 text-base text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              <a
                href="https://wa.me/905443031918"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp’tan Randevu Al
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-55 border-white/70 bg-white/10 px-8 py-6 text-base text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-foreground"
            >
              <a href="tel:+905443031918" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Hemen Ara
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}