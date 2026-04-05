import Link from "next/link"
import { MapPin, Phone, MessageCircle } from "lucide-react"

const navigation = {
  hizmetler: [
    { name: "Keratin Bakım", href: "/keratin" },
    { name: "Mikro Kaynak", href: "/mikro-kaynak" },
    { name: "Saç Renklendirme", href: "/hizmetler" },
    { name: "Kesim & Şekillendirme", href: "/hizmetler" },
  ],
  kurumsal: [
    { name: "Hakkımızda", href: "/hakkimizda" },
    { name: "Galeri", href: "/galeri" },
    { name: "İletişim", href: "/iletisim" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-[0.03em] text-background">
                Saloon Merve Yılmaz
              </span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-background/72 sm:text-base">
              Mersin’de keratin bakım, mikro kaynak ve profesyonel saç dönüşümü
              odaklı premium kuaför deneyimi.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/905443031918"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-background/15 px-4 py-2 text-sm text-background/85 transition-colors hover:bg-background/10 hover:text-background"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href="tel:+905443031918"
                className="inline-flex items-center gap-2 rounded-full border border-background/15 px-4 py-2 text-sm text-background/85 transition-colors hover:bg-background/10 hover:text-background"
              >
                <Phone className="h-4 w-4" />
                Ara
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-background">
              Hizmetler
            </h3>
            <ul className="space-y-3">
              {navigation.hizmetler.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-background">
              Keşfet
            </h3>
            <ul className="space-y-3">
              {navigation.kurumsal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-2 text-sm text-background/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Mersin Yenişehir, Bahçelievler</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-6">
          <p className="text-center text-sm text-background/50">
            &copy; {new Date().getFullYear()} Saloon Merve Yılmaz. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  )
}