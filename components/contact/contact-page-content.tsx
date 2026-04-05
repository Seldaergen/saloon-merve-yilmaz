"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Adres",
    details: ["Bahcelievler Mahallesi", "Yenisehir, Mersin"],
  },
  {
    icon: Phone,
    title: "Telefon",
    details: ["+90 544 303 19 18"],
    link: "tel:+905443031918",
  },
  {
    icon: Clock,
    title: "Calisma Saatleri",
    details: ["Pazartesi - Cumartesi", "09:00 - 19:00"],
  },
]

const workingHours = [
  { day: "Pazartesi", hours: "09:00 - 19:00" },
  { day: "Sali", hours: "09:00 - 19:00" },
  { day: "Carsamba", hours: "09:00 - 19:00" },
  { day: "Persembe", hours: "09:00 - 19:00" },
  { day: "Cuma", hours: "09:00 - 19:00" },
  { day: "Cumartesi", hours: "09:00 - 19:00" },
  { day: "Pazar", hours: "Kapali" },
]

export function ContactPageContent() {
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
              Iletisim
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Randevu almak veya sorulariniz icin bize ulasin.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-16 md:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div 
              className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8">
                Bize Ulasin
              </h2>

              <div className="space-y-6 mb-8">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">{item.title}</p>
                      {item.link ? (
                        <a 
                          href={item.link} 
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {item.details.join(", ")}
                        </a>
                      ) : (
                        item.details.map((detail, i) => (
                          <p key={i} className="text-muted-foreground">{detail}</p>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button
                  asChild
                  size="lg"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <a
                    href="https://wa.me/905443031918"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="flex-1 border-foreground/20 hover:bg-foreground/5"
                >
                  <a href="tel:+905443031918" className="flex items-center justify-center gap-2">
                    <Phone className="h-5 w-5" />
                    Hemen Ara
                  </a>
                </Button>
              </div>

              {/* Working Hours */}
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4">Calisma Saatleri</h3>
                <div className="space-y-3">
                  {workingHours.map((item) => (
                    <div key={item.day} className="flex justify-between items-center">
                      <span className="text-foreground">{item.day}</span>
                      <span className={`${item.hours === "Kapali" ? "text-destructive" : "text-muted-foreground"}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <div 
              className={`transition-all duration-700 ease-out ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="rounded-xl overflow-hidden h-full min-h-[400px] lg:min-h-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3190.8897!2d34.6037!3d36.7897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ3JzIzLjAiTiAzNMKwMzYnMTMuMyJF!5e0!3m2!1str!2str!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Salon Konumu"
                  className="grayscale contrast-100"
                />
              </div>
              <div className="mt-4">
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-foreground/20 hover:bg-foreground/5"
                >
                  <a
                    href="https://maps.google.com/?q=Mersin+Yenisehir+Bahcelievler"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MapPin className="h-4 w-4" />
                    {"Google Maps'te Ac"}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-foreground">
        <div className="mx-auto max-w-3xl px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-background mb-6">
            Hayalinizdeki Saclara Kavusmak Icin Hemen Arayın
          </h2>
          <p className="text-background/80 text-lg mb-8">
            Uzman ekibimizle tanisin. WhatsApp uzerinden aninda iletisime gecin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                {"WhatsApp'tan Yaz"}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/30 text-background hover:bg-background/10 bg-transparent"
            >
              <a href="tel:+905443031918" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                +90 544 303 19 18
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
