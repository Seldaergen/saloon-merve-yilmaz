"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check } from "lucide-react"

const advantages = [
  "Doğal ve fark edilmeyen görünüm",
  "Kendi saçınız gibi hissettirir",
  "Hafif ve konforlu kullanım",
  "4–6 ay kullanım süresi",
  "Yüzme ve spor yapmaya uygun",
  "Her saç tipine uyum sağlar",
]

const idealFor = [
  "İnce ve seyrek saçlı kişiler",
  "Saç dökülmesi yaşayanlar",
  "Daha dolgun görünüm isteyenler",
  "Saçını uzatmak isteyenler",
  "Özel günler için hızlı çözüm arayanlar",
]

const careInfo = [
  {
    title: "Günlük Tarama",
    description:
      "Saçınızı nazik şekilde tarayın, kaynak noktalarına baskı uygulamamaya dikkat edin.",
  },
  {
    title: "Yıkama",
    description:
      "Sülfatsız şampuan tercih edin, kaynak bölgelerini sert şekilde ovalamayın.",
  },
  {
    title: "Kurutma",
    description:
      "Düşük ısıda kurutma yapın veya mümkünse doğal kurumasını bekleyin.",
  },
  {
    title: "Bakım Kontrolü",
    description:
      "6–8 haftada bir bakım randevularına gelerek kaynakların konumunu koruyun.",
  },
]

export function MikroKaynakPageContent() {
  const { ref, isInView } = useInView({ threshold: 0.05 })

  return (
    <div className="pt-24 pb-20" ref={ref as React.Ref<HTMLDivElement>}>
      {/* HERO */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-salon.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div
            className={`max-w-3xl transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-white/70">
              Mikro Kaynak
            </p>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6">
              Doğal Görünümlü Uzun ve Dolgun Saçlar
              <span className="block">Mikro Kaynak ile Mümkün</span>
            </h1>

            <p className="text-white/90 text-lg md:text-xl mb-8">
              Kendi saçınız gibi görünen, hafif ve konforlu mikro kaynak uygulaması ile saçınıza hacim ve uzunluk kazandırın.
            </p>

            <Button asChild size="lg">
              <a
                href="https://wa.me/905443031918"
                target="_blank"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp’tan Bilgi Al
              </a>
            </Button>

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/80">
              <span className="bg-white/10 px-4 py-2 rounded-full">Doğal görünüm</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">Hafif kullanım</span>
              <span className="bg-white/10 px-4 py-2 rounded-full">4–6 ay kullanım</span>
            </div>
          </div>
        </div>
      </section>

      {/* NEDİR */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              Mikro Kaynak Nedir?
            </h2>
            <p className="text-muted-foreground mb-4">
              Mikro kaynak, saçınıza zarar vermeden uygulanan ve en doğal görünümü sağlayan saç uzatma yöntemlerinden biridir.
            </p>
            <p className="text-muted-foreground">
              Doğru uygulandığında kaynaklar fark edilmez ve saçınız tamamen doğal görünür.
            </p>
          </div>

          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: "url('/service-mikro-kaynak.jpg')" }}
            />
          </div>
        </div>
      </section>

      {/* AVANTAJ */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: "url('/after-2.jpg')" }}
            />
          </div>

          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              Mikro Kaynak Sonrası Ne Kazanırsınız?
            </h2>

            <ul className="space-y-4">
              {advantages.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <Check className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BEFORE AFTER */}
      <section className="py-16 md:py-24 bg-background text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-10">
          Öncesi & Sonrası
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="relative">
            <img src="/before-3.jpg" className="rounded-xl" />
            <span className="absolute top-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              Önce
            </span>
          </div>

          <div className="relative">
            <img src="/after-3.jpg" className="rounded-xl" />
            <span className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-sm">
              Sonra
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-center">
        <h2 className="text-3xl md:text-4xl text-white mb-6">
          Saçınıza En Uygun Mikro Kaynak
          <span className="block">Seçimini Birlikte Yapalım</span>
        </h2>

        <p className="text-white/80 mb-6">
          WhatsApp üzerinden saçınıza uygun uygulamayı birlikte belirleyelim.
        </p>

        <Button asChild size="lg">
          <a href="https://wa.me/905443031918">
            WhatsApp’tan Bilgi Al
          </a>
        </Button>

        <p className="text-white/60 mt-4 text-sm">
          Ortalama yanıt süresi: 5–10 dakika
        </p>
      </section>
    </div>
  )
}