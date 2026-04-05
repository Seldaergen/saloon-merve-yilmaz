"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="bg-secondary/70 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-14 text-center transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
            İletişim
          </p>

          <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Randevu İçin Bizimle
            <span className="block">İletişime Geçin</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keratin bakım, mikro kaynak ve saç dönüşümü için hızlıca randevu
            oluşturmak ya da bilgi almak için bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* MAP */}
          <div
            className={`overflow-hidden rounded-[2rem] border border-border/60 transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <iframe
              src="https://www.google.com/maps?q=Mersin+Yenisehir+Bahcelievler&output=embed"
              className="h-[420px] w-full grayscale"
              loading="lazy"
              title="Salon Konumu"
            />
          </div>

          {/* CONTACT */}
          <div
            className={`rounded-[2rem] border border-border/70 bg-card p-8 transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "120ms" }}
          >
            <h3 className="mb-8 font-serif text-2xl font-semibold text-foreground">
              İletişim Bilgileri
            </h3>

            <div className="mb-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Adres</p>
                  <p className="text-muted-foreground">
                    Mersin Yenişehir, Bahçelievler
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Telefon</p>
                  <a
                    href="tel:+905443031918"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    +90 544 303 19 18
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Çalışma Saatleri
                  </p>
                  <p className="text-muted-foreground">
                    Pazartesi - Cumartesi: 09:00 – 19:00
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a
                  href="https://wa.me/905443031918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>

              <Button asChild variant="outline">
                <a
                  href="tel:+905443031918"
                  className="flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Ara
                </a>
              </Button>

              <Button asChild variant="outline">
                <a
                  href="https://maps.google.com/?q=Mersin+Yenisehir+Bahcelievler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  Konum
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}