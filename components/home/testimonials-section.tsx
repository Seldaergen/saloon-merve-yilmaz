"use client"

import { useInView } from "@/hooks/use-in-view"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ayşe K.",
    text: "Keratin bakım sonrasında saçlarım çok daha yumuşak, parlak ve toparlanmış göründü. Sonuçtan gerçekten çok memnun kaldım.",
    rating: 5,
    service: "Keratin Bakım",
  },
  {
    name: "Fatma Y.",
    text: "Mikro kaynak uygulaması hem çok doğal durdu hem de kullanımı düşündüğümden çok daha rahat oldu.",
    rating: 5,
    service: "Mikro Kaynak",
  },
  {
    name: "Elif M.",
    text: "Renk tam istediğim gibi oldu. Süreç boyunca çok özenli ve titiz çalışıldı, içime sinen bir sonuç çıktı.",
    rating: 5,
    service: "Saç Renklendirme",
  },
]

export function TestimonialsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-14 text-center transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
            Müşteri Deneyimleri
          </p>

          <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Güzel Sonuçların En Güçlü
            <span className="block">Kanıtı Gerçek Deneyimler</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keratin bakım, mikro kaynak ve renklendirme uygulamalarından sonra
            müşterilerimizin paylaştığı memnuniyet dolu yorumlar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`rounded-3xl border border-border/70 bg-card p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-md md:p-8 ${
                isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 140}ms` }}
            >
              <div className="mb-5 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="mb-6 text-base leading-relaxed text-foreground/90 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.service}
                  </p>
                </div>

                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  5.0
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}