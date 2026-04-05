"use client"

import { useInView } from "@/hooks/use-in-view"

const products = [
  {
    name: "Keratin Bakım Ürünleri",
    description: "Pürüzsüzlük, parlaklık ve bakım desteği için tercih edilen profesyonel seri.",
    image: "/product-1.jpg",
  },
  {
    name: "Onarıcı Bakım Maskeleri",
    description: "İşlem görmüş saçlarda nem, yumuşaklık ve toparlanma desteği sunan bakım grubu.",
    image: "/product-2.jpg",
  },
  {
    name: "Koruyucu Serum & Bakım",
    description: "Isı, kuruluk ve dış etkenlere karşı saçın görünümünü destekleyen tamamlayıcı bakım.",
    image: "/product-3.jpg",
  },
  {
    name: "Renk Koruyucu Seri",
    description: "Renklendirme sonrası canlı görünümü ve saç kalitesini destekleyen profesyonel çözümler.",
    image: "/product-4.jpg",
  },
]

export function ProductsSection() {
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
            Profesyonel Ürün Desteği
          </p>

          <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Saçınıza Uygun Ürünlerle
            <span className="block">Daha Güçlü Sonuçlar</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keratin bakım, renklendirme ve onarım uygulamalarında saç yapısına
            uygun profesyonel ürünlerle çalışıyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`group overflow-hidden rounded-3xl border border-border/70 bg-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg ${
                isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-4/4.5 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
              </div>

              <div className="p-5">
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {product.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 text-center transition-all duration-700 ease-out ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "350ms" }}
        >
          <p className="text-sm text-muted-foreground">
            Kullanılan ürün ve uygulama planı, saçın yapısına ve ihtiyaçlarına göre belirlenir.
          </p>
        </div>
      </div>
    </section>
  )
}