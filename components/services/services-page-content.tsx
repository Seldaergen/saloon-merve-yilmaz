"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

const services = [
  {
    title: "Keratin Bakım",
    description:
      "Kabarık ve zor şekil alan saçlar için daha pürüzsüz, parlak ve kontrol edilebilir bir görünüm sağlar.",
    image: "/service-keratin.jpg",
    featured: true,
  },
  {
    title: "Mikro Kaynak",
    description:
      "Doğal görünümle saçınıza uzunluk ve hacim kazandırır. Hafif ve konforlu kullanım sağlar.",
    image: "/service-mikro.jpg",
    featured: true,
  },
  {
    title: "Saç Renklendirme",
    description:
      "Size özel renk tasarımları ile saçınıza canlı ve doğal geçişli bir görünüm kazandırılır.",
    image: "/service-color.jpg",
  },
  {
    title: "Kesim & Şekillendirme",
    description:
      "Yüz tipinize ve tarzınıza uygun modern kesimlerle daha dengeli ve şık bir görünüm elde edilir.",
    image: "/service-cut.jpg",
  },
  {
    title: "Ombre & Balyaj",
    description:
      "Doğal geçişli renk tonlarıyla modern ve dikkat çekici bir stil oluşturulur.",
    image: "/service-ombre.jpg",
  },
  {
    title: "Özel Gün Saç Tasarımı",
    description:
      "Düğün, nişan ve özel günler için profesyonel ve kalıcı saç tasarımları uygulanır.",
    image: "/service-event.jpg",
  },
]

export function ServicesPageContent() {
  const { ref, isInView } = useInView({ threshold: 0.05 })

  return (
    <div className="pt-24 pb-20" ref={ref}>
      {/* HERO */}
      <section className="bg-secondary/70 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-primary/80">
            Hizmetler
          </p>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
            Saçınız İçin Doğru
            <span className="block">Uygulamayı Birlikte Seçiyoruz</span>
          </h1>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Keratin bakım, mikro kaynak ve renklendirme başta olmak üzere
            saçınıza en uygun uygulamayı belirleyerek en iyi sonucu hedefliyoruz.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative rounded-3xl overflow-hidden transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 p-6 text-white">
                {service.featured && (
                  <span className="inline-block mb-3 px-3 py-1 text-xs bg-primary rounded-full">
                    Öne Çıkan
                  </span>
                )}

                <h3 className="font-serif text-2xl mb-2">
                  {service.title}
                </h3>

                <p className="text-white/80 text-sm mb-4">
                  {service.description}
                </p>

                <Button asChild size="sm">
                  <a
                    href="https://wa.me/905443031918"
                    target="_blank"
                    className="flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Bilgi Al
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground py-20 text-center">
        <h2 className="text-3xl md:text-4xl text-white mb-6">
          Saçınız İçin En Doğru Hizmeti
          <span className="block">Birlikte Belirleyelim</span>
        </h2>

        <p className="text-white/80 mb-6">
          WhatsApp üzerinden saçınıza uygun uygulamayı hızlıca öğrenin.
        </p>

        <Button asChild size="lg">
          <a href="https://wa.me/905443031918">
            WhatsApp’tan Yaz
          </a>
        </Button>

        <p className="text-white/60 mt-4 text-sm">
          Ortalama yanıt süresi: 5–10 dakika
        </p>
      </section>
    </div>
  )
}