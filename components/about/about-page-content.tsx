"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { MessageCircle, Award, Heart, Shield, Sparkles } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Uzmanlik",
    description: "Yillik deneyim ve sürekli egitimlerle sektordeki en son teknikleri uyguluyoruz.",
  },
  {
    icon: Heart,
    title: "Musteri Memnuniyeti",
    description: "Her musterimize ozel ilgi gosteriyor, beklentilerini asmayi hedefliyoruz.",
  },
  {
    icon: Shield,
    title: "Kalite ve Hijyen",
    description: "En yuksek hijyen standartlarinda, profesyonel urunlerle calisiyoruz.",
  },
  {
    icon: Sparkles,
    title: "Yenilikcilik",
    description: "Sektordeki yenilikleri takip ederek size en iyi sonuclari sunuyoruz.",
  },
]

export function AboutPageContent() {
  const { ref, isInView } = useInView({ threshold: 0.05 })

  return (
    <div className="pt-24 pb-20" ref={ref}>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div 
            className={`text-center transition-all duration-700 ease-out ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
              Hakkimizda
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Mersin&apos;de sac bakimi ve guzellik alaninda fark yaratan bir salon.
            </p>
          </div>
        </div>
      </section>

      {/* About Merve Yilmaz */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div 
              className={`aspect-[4/5] rounded-2xl overflow-hidden transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80')" }}
              />
            </div>
            <div 
              className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Merve Yilmaz
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sac bakimi ve guzellik sektorundeki yillik deneyimimle, Mersin&apos;de size en iyi hizmeti sunmak icin calisiyorum. Meslegime olan tutkum ve sürekli kendimi gelistirme cabalariyla, her musterime ozel ve kisiye ozel cozumler sunuyorum.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Keratin bakim ve mikro kaynak konularinda uzmanlasmis olmam, sizlere en dogal ve kalici sonuclari sunmami sagliyor. Her yil duzenli olarak ulusal ve uluslararasi egitimlere katilarak, sektordeki en son teknikleri ogrenmeye devam ediyorum.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Amacim, her musterimin salondan mutlu ve kendine guvenen bir sekilde ayrilmasini saglamak. Saciniz sizin taciniz, ben de onu en iyi sekilde parlatmak icin buradayim.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div 
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Degerlerimiz
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Calisma prensiplerimiz ve size sundugumuz degerler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`bg-card rounded-xl p-6 border border-border text-center transition-all duration-700 ease-out ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Vision */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div 
              className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Vizyonumuz
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Saloon Merve Yilmaz olarak amacimiz, Mersin&apos;de sac bakimi ve guzellik hizmetlerinde referans nokta olmak. Her musterimize ozel, kisisellestirilmis hizmet sunarak, saclarin sadece sekil degil, saglik kazanmasini hedefliyoruz.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Modern teknikler, profesyonel urunler ve deneyimli kadromuzla, sizin icin en iyisini yapmak icin buradayiz. Bizim icin her musteri ozeldir ve her sac bakimi bir sanat eseridir.
              </p>
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a
                  href="https://wa.me/905443031918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Bize Ulasin
                </a>
              </Button>
            </div>
            <div 
              className={`aspect-[4/3] rounded-xl overflow-hidden transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80')" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Hygiene */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div 
              className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Kalite ve Hijyen
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Salonumuzda kullanilan tum aletler her kullanim sonrasi sterilize edilmektedir. Tek kullanimlik malzemeler tercih edilerek, hijyen standartlari en ust duzeyde tutulmaktadir.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Kullandigimiz tum urunler, taninan ve guvenilir profesyonel markalardan secilmektedir. Sac sagliginiz icin sadece en kaliteli urunleri kullaniyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
