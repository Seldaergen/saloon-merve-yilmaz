import { Metadata } from "next"
import { AboutPageContent } from "@/components/about/about-page-content"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Hakkimizda | Saloon Merve Yilmaz",
  description: "Merve Yilmaz ve salonumuz hakkinda bilgi edinin. Mersin'de profesyonel sac bakimi, kalite ve hijyen standartlariyla hizmet veriyoruz.",
}

export default function HakkimizdaPage() {
  return (
    <>
      <AboutPageContent />
      <Footer />
    </>
  )
}
