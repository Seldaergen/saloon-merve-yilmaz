"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check } from "lucide-react"

const benefits = [
  "Kabarıklığın azalmasına yardımcı olur",
  "Daha pürüzsüz ve parlak bir görünüm sağlar",
  "Saçın daha kolay taranmasına destek olur",
  "Günlük şekillendirme süresini azaltır",
  "Nemli havalarda daha kontrollü görünüm sunar",
  "Doğru uygulamada uzun süreli etki sağlar",
]

const idealFor = [
  "Kabarık ve şekil almakta zorlanan saçlar",
  "Yıpranmış ve mat görünen saçlar",
  "Daha parlak ve yumuşak bir görünüm isteyenler",
  "Günlük saç rutinini kolaylaştırmak isteyenler",
  "İşlem görmüş saçlarda daha düzenli görünüm hedefleyenler",
  "Saçını daha bakımlı ve kontrollü görmek isteyenler",
]

const processSteps = [
  {
    step: 1,
    title: "Saç Analizi",
    description:
      "Saç yapınız, yoğunluğu ve ihtiyaçları değerlendirilerek size uygun uygulama planı belirlenir.",
  },
  {
    step: 2,
    title: "Hazırlık ve Temizlik",
    description:
      "Saç, uygulamaya hazır hale gelmesi için profesyonel ürünlerle temizlenir ve hazırlanır.",
  },
  {
    step: 3,
    title: "Keratin Uygulaması",
    description:
      "Saç tellerine uygun şekilde keratin bakım uygulanır ve işlem dikkatle tamamlanır.",
  },
  {
    step: 4,
    title: "Sabitleme ve Son Dokunuş",
    description:
      "Uygulama sabitlenir, saç şekillendirilir ve daha pürüzsüz bir görünüm elde edilir.",
  },
]

export function KeratinPageContent() {
  const { ref, isInView } = useInView({ threshold: 0.05 })

  return (
    <div className="pt-24 pb-20" ref={ref as React.Ref<HTMLDivElement>}>
      <section className="relative overflow-hidden py-20 md:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/keratin-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`max-w-3xl transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-white/75 sm:text-sm">
              Saloon Merve Yılmaz · Keratin Bakım
            </p>

            <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Kabarık ve Şekil Almayan Saçlara
              <span className="block">Pürüzsüz ve Parlak Görünüm</span>
            </h1>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
              Keratin bakım ile saçınız daha yumuşak, daha kolay şekil alan ve
              daha sağlıklı görünen bir yapıya kavuşur.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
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
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/80">
              <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                3–6 ay kalıcılık
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                Doğal görünüm
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                Saç yapısına uygun uygulama
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div
            className={`transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Keratin Bakım Nedir?
            </p>

            <h2 className="mb-6 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Daha Düzgün, Daha Yumuşak,
              <span className="block">Daha Bakımlı Bir Görünüm</span>
            </h2>

            <p className="mb-5 leading-relaxed text-muted-foreground">
              Keratin bakım, saçın kabarıklığını azaltmaya, daha pürüzsüz ve
              parlak görünmesine yardımcı olan profesyonel bir bakım
              uygulamasıdır.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              Özellikle mat, zor şekil alan, yıpranmış veya dağınık görünen
              saçlarda daha kontrollü ve bakımlı bir görünüm hedeflenir.
            </p>
          </div>

          <div
            className={`aspect-[4/3] overflow-hidden rounded-[2rem] transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/keratin-info.jpg')" }}
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/70 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div
            className={`order-2 aspect-[4/3] overflow-hidden rounded-[2rem] transition-all duration-700 ease-out lg:order-1 ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: "url('/keratin-benefits.jpg')" }}
            />
          </div>

          <div
            className={`order-1 transition-all duration-700 ease-out lg:order-2 ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Keratin Sonrası
            </p>

            <h2 className="mb-6 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Keratin Sonrası Saçınızda
              <span className="block">Ne Değişir?</span>
            </h2>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Kimler İçin Uygun?
            </p>

            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Bu Uygulama Size Uygun mu?
            </h2>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {idealFor.map((item, index) => (
              <div
                key={index}
                className={`rounded-2xl border border-border/70 bg-card p-6 text-center transition-all duration-700 ease-out ${
                  isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <p className="leading-relaxed text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/70 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Uygulama Süreci
            </p>

            <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Uygulama Nasıl Yapılır?
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Uygulama öncesinde saç yapınız değerlendirilir ve süreç buna göre
              planlanır.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, index) => (
              <div
                key={item.step}
                className={`rounded-3xl border border-border/70 bg-card p-6 transition-all duration-700 ease-out ${
                  isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  {item.step}
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Gerçek Sonuçlar
            </p>

            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Öncesi ve Sonrası
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: "url('/before-1.jpg')" }}
              />
              <div className="absolute left-4 top-4 rounded-full bg-black/50 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                Önce
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: "url('/after-1.jpg')" }}
              />
              <div className="absolute left-4 top-4 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                Sonra
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-white/70 sm:text-sm">
            Randevu
          </p>

          <h2 className="mb-6 font-serif text-3xl font-semibold text-background sm:text-4xl">
            Saçınız İçin En Uygun Keratin
            <span className="block">Uygulamasını Öğrenin</span>
          </h2>

          <p className="mb-8 text-base leading-relaxed text-background/80 sm:text-lg">
            WhatsApp üzerinden saçınıza uygun uygulamayı birlikte belirleyelim.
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