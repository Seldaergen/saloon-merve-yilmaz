import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { BeforeAfterSection } from "@/components/home/before-after-section"
import { WhyUsSection } from "@/components/home/why-us-section"
import { ProductsSection } from "@/components/home/products-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ContactSection } from "@/components/home/contact-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <BeforeAfterSection />
      <WhyUsSection />
      <ProductsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}