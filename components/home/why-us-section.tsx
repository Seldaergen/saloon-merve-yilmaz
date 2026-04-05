"use client"

import { useInView } from "@/hooks/use-in-view"
import { Sparkles, ShieldCheck, Heart, Scissors } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Kişiye Uygun Uygulama Planı",
    description:
      "Her saç yapısı, yoğunluğu ve hedef görünüm farklıdır. Uygulamaları buna göre planlıyoruz.",
  },
  {
    icon: ShieldCheck,
    title: "Profesyonel Ürün Seçimi",
    description:
      "İşlemlerde saçın yapısına uygun, profesyonel ve güvenilir ürünlerle çalışıyoruz.",
  },
  {
    icon: Heart,
    title: "Saç Sağlığını Öncelikleyen Yaklaşım",
    description:
      "Sadece güzel görünüm değil, işlem sonrasında saçın sağlıklı kalması da bizim için önemli.",
  },
  {
    icon: Scissors,
    title: "Modern Teknikler, Doğal Sonuçlar",
    description:
      "Keratin bakım, mikro kaynak ve renklendirme uygulamalarında doğal ve güçlü sonuçlara odaklanıyoruz.",
  },
]

export function WhyUsSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div
          className={`transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
            Neden Saloon Merve Yılmaz
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Saçınıza Uygun Olanı
            <span className="block">Birlikte Belirliyoruz</span>
          </h2>

          <p className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Mersin’de keratin bakım, mikro kaynak ve saç dönüşümü alanında;
            görünümü, konforu ve saç sağlığını birlikte düşünen uygulamalara
            odaklanıyoruz.
          </p>

          <div className="space-y-5">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`flex gap-4 rounded-2xl border border-border/70 bg-card/70 p-4 transition-all duration-700 ease-out ${
                  isInView
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100 + 150}ms` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h3 className="mb-1 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`relative transition-all duration-1000 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <div className="aspect-4/5 overflow-hidden rounded-4xl">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/why-us.jpg')" }}
            />
          </div>

          <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-3xl bg-primary/15 -z-10" />
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-3xl bg-secondary -z-10" />
        </div>
      </div>
    </section>
  )
}