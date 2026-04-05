"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

const categories = [
  { id: "all", name: "Tümü" },
  { id: "transformation", name: "Saç Dönüşümü" },
  { id: "coloring", name: "Renklendirme" },
  { id: "mikro-kaynak", name: "Mikro Kaynak" },
  { id: "keratin", name: "Keratin" },
]

const galleryItems = [
  {
    id: 1,
    category: "transformation",
    image: "/after-1.jpg",
    title: "Saç Dönüşümü",
  },
  {
    id: 2,
    category: "keratin",
    image: "/after-.jpg",
    title: "Keratin Bakım Sonrası",
  },
  {
    id: 3,
    category: "coloring",
    image: "/after-3.jpg",
    title: "Renklendirme Uygulaması",
  },
  {
    id: 4,
    category: "mikro-kaynak",
    image: "/service-mikro-kaynak.jpg",
    title: "Mikro Kaynak Uygulaması",
  },
  {
    id: 5,
    category: "transformation",
    image: "/service-transformation.jpg",
    title: "Öncesi ve Sonrası",
  },
  {
    id: 6,
    category: "coloring",
    image: "/service-coloring.jpg",
    title: "Ombre / Balyaj",
  },
  {
    id: 7,
    category: "keratin",
    image: "/service-keratin.jpg",
    title: "Parlak ve Pürüzsüz Görünüm",
  },
  {
    id: 8,
    category: "mikro-kaynak",
    image: "/service-mikro-kaynak.jpg",
    title: "Dolgun ve Uzun Saçlar",
  },
  {
    id: 9,
    category: "transformation",
    image: "/service-transformation.jpg",
    title: "Stil Dönüşümü",
  },
  {
    id: 10,
    category: "coloring",
    image: "/hero-salon.jpg",
    title: "Saç Renk Geçişi",
  },
  {
    id: 11,
    category: "keratin",
    image: "/product-1.jpg",
    title: "Keratin Uygulaması",
  },
  {
    id: 12,
    category: "mikro-kaynak",
    image: "/product-2.jpg",
    title: "Doğal Kaynak Görünümü",
  },
]

export function GalleryPageContent() {
  const { ref, isInView } = useInView({ threshold: 0.05 })
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <div className="pt-24 pb-20" ref={ref}>
      <section className="bg-secondary/70 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Galeri
            </p>

            <h1 className="mb-6 font-serif text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">
              Gerçek Uygulamalar,
              <span className="block">Gerçek Sonuçlar</span>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Keratin bakım, mikro kaynak, renklendirme ve saç dönüşümü
              uygulamalarımızdan seçtiğimiz gerçek çalışmalarımızı inceleyin.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-10 flex flex-wrap justify-center gap-3 transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                className={
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border/70 bg-transparent hover:bg-muted"
                }
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] transition-all duration-700 ease-out ${
                  isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="translate-y-3 transition-transform duration-300 group-hover:translate-y-0">
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
                      {categories.find((c) => c.id === item.category)?.name}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-white/70 sm:text-sm">
            Randevu
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold text-background sm:text-4xl">
            Beğendiğiniz Görünüm İçin
            <span className="block">Bizimle İletişime Geçin</span>
          </h2>

          <p className="mb-8 text-base leading-relaxed text-background/80 sm:text-lg">
            Saç yapınıza uygun uygulamayı birlikte belirleyelim. WhatsApp
            üzerinden hızlıca bilgi alabilirsiniz.
          </p>

          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <a
              href="https://wa.me/905443031918"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp’tan Bilgi Al
            </a>
          </Button>

          <p className="mt-4 text-sm text-background/70">
            Ortalama yanıt süresi: 5–10 dakika
          </p>
        </div>
      </section>
    </div>
  )
}