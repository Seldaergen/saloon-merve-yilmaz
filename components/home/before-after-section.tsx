"use client"

import { useState } from "react"
import { useInView } from "@/hooks/use-in-view"

const transformations = [
  {
    before: "/before-1.jpg",
    after: "/after-1.jpg",
    title: "Keratin Dönüşümü",
  },
  {
    before: "/before-2.jpg",
    after: "/after-2.jpg",
    title: "Renk Dönüşümü",
  },
  {
    before: "/before-3.jpg",
    after: "/after-3.jpg",
    title: "Mikro Kaynak",
  },
]

function BeforeAfterSlider({
  before,
  after,
  title,
}: {
  before: string
  after: string
  title: string
}) {
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleMove = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clientX =
      "touches" in e ? e.touches[0]?.clientX ?? rect.left : e.clientX

    const x = clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  return (
    <div className="group relative aspect-3/4 overflow-hidden rounded-3xl bg-card shadow-sm cursor-ew-resize">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${after}')` }}
      />

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${before}')`,
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
        }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent" />

      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/95 shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/95 shadow-xl">
          <div className="flex items-center gap-1">
            <span className="block h-3 w-[1.5px] rounded-full bg-foreground/50" />
            <span className="block h-3 w-[1.5px] rounded-full bg-foreground/50" />
          </div>
        </div>
      </div>

      <div className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
        Önce
      </div>

      <div className="absolute right-4 top-4 rounded-full bg-primary/95 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
        Sonra
      </div>

      <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
        <span className="inline-flex rounded-full bg-white/92 px-4 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm">
          {title}
        </span>
      </div>

      <div
        className="absolute inset-0"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
      />
    </div>
  )
}

export function BeforeAfterSection() {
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
            Gerçek Sonuçlar
          </p>

          <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            Dönüşümü Sadece Anlatmıyoruz,
            <span className="block">Gösteriyoruz</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Keratin bakım, renklendirme ve mikro kaynak uygulamalarındaki
            gerçek değişimi sürükleyerek inceleyin.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {transformations.map((item, index) => (
            <div
              key={item.title}
              className={`transition-all duration-700 ease-out ${
                isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 140}ms` }}
            >
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                title={item.title}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}