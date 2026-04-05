"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, Phone, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Ana Sayfa", href: "/" },
  { name: "Hizmetler", href: "/hizmetler" },
  { name: "Keratin", href: "/keratin" },
  { name: "Mikro Kaynak", href: "/mikro-kaynak" },
  { name: "Galeri", href: "/galeri" },
  { name: "Hakkımızda", href: "/hakkimizda" },
  { name: "İletişim", href: "/iletisim" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          <div className="flex min-w-0 flex-1">
            <Link
              href="/"
              className="group inline-flex min-w-0 items-center gap-3"
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border/60 bg-white">
                <Image
                  src="/logo.png"
                  alt="Saloon Merve Yılmaz logo"
                  fill
                  className="object-cover"
                  sizes="40px"
                  priority
                />
              </div>

              <div className="min-w-0">
                <span className="hidden font-serif text-2xl font-semibold tracking-[0.04em] text-foreground transition-opacity duration-300 group-hover:opacity-80 sm:block">
                  Saloon Merve Yılmaz
                </span>
                <span className="block truncate font-serif text-lg font-semibold tracking-[0.03em] text-foreground transition-opacity duration-300 group-hover:opacity-80 sm:hidden">
                  Merve Yılmaz
                </span>
              </div>
            </Link>
          </div>

          <div className="flex shrink-0 lg:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full p-2 text-foreground transition-colors duration-300 hover:bg-muted"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menüyü aç"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-x-7">
            {navigation.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-300",
                    isActive
                      ? "text-foreground"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-3">
            <Button
              asChild
              variant="outline"
              className="border-border/70 bg-transparent hover:bg-muted"
            >
              <a
                href="https://wa.me/905443031918"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>

            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a href="tel:+905443031918" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Hemen Ara
              </a>
            </Button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[100] lg:hidden",
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300",
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={cn(
            "absolute top-0 right-0 h-dvh w-full max-w-sm border-l border-border bg-background shadow-2xl transition-transform duration-300 ease-out",
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5">
            <Link
              href="/"
              className="inline-flex min-w-0 items-center gap-3"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border/60 bg-white">
                <Image
                  src="/logo.png"
                  alt="Saloon Merve Yılmaz logo"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>

              <span className="truncate font-serif text-lg font-semibold text-foreground">
                Saloon Merve Yılmaz
              </span>
            </Link>

            <button
              type="button"
              className="shrink-0 rounded-full p-2 text-foreground transition-colors duration-300 hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Menüyü kapat"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex h-[calc(100dvh-81px)] flex-col overflow-y-auto px-6 py-6">
            <div className="space-y-2">
              {navigation.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors duration-300",
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-foreground/80 hover:bg-muted hover:text-foreground"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>

            <div className="mt-8 grid gap-3">
              <Button asChild variant="outline" className="w-full">
                <a
                  href="https://wa.me/905443031918"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp’tan Yaz
                </a>
              </Button>

              <Button asChild className="w-full">
                <a
                  href="tel:+905443031918"
                  className="flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}