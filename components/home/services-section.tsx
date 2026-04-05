"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"

const services = [
  {
    title: "Keratin Bakım",
    description:
      "Yıpranmış saçlara daha pürüzsüz, parlak ve sağlıklı bir görünüm kazandıran profesyonel bakım uygulamaları.",
    image: "/service-keratin.jpg",
    featured: true,
    badge: "Öne Çıkan Uzmanlık",
    href: "/keratin",
  },
  {
    title: "Mikro Kaynak",
    description:
      "Doğal görünüm sağlayan, konforlu kullanıma uygun ve kişiye özel planlanan saç uzatma çözümleri.",
    image: "/service-mikro-kaynak.jpg",
    featured: true,
    badge: "Öne Çıkan Uzmanlık",
    href: "/mikro-kaynak",
  },
  {
    title: "Saç Renklendirme",
    description:
      "Ombre, kızıl, sarı ve özel ton çalışmalarıyla yüzünüze ve stilinize uygun renk dönüşümleri.",
    image: "/service-renklendirme.jpg",
    featured: false,
    href: "/hizmetler",
  },
  {
    title: "Kesim & Şekillendirme",
    description:
      "Yüz tipinize ve saç yapınıza uygun modern kesim, fön ve şekillendirme uygulamaları.",
    image: "/service-kesim.jpg",
    featured: false,
    href: "/hizmetler",
  },
]

export function ServicesSection() {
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
            Uzmanlık Alanlarımız
          </p>

          <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Güzelliği Rastgele Değil,
            <span className="block">Doğru Uygulamayla Tasarlıyoruz</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keratin bakım, mikro kaynak, renklendirme ve şekillendirme
            uygulamalarında saçınıza uygun, doğal ve güçlü sonuçlara odaklanıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className={`group relative overflow-hidden rounded-3xl transition-all duration-700 ease-out ${
                service.featured
                  ? "aspect-[4/4.4] md:aspect-[4/4.6]"
                  : "aspect-4/3"
              } ${
                isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-black/10" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="flex items-end justify-between gap-4">
                  <div className="max-w-md">
                    {service.badge && (
                      <span className="mb-3 inline-flex rounded-full bg-white/14 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                        {service.badge}
                      </span>
                    )}

                    <h3 className="mb-2 font-serif text-2xl font-semibold text-white md:text-3xl">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-white/82 md:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}