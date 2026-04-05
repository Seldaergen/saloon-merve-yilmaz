import { Metadata } from "next"
import { ContactPageContent } from "@/components/contact/contact-page-content"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Iletisim | Saloon Merve Yilmaz",
  description: "Randevu almak veya sorulariniz icin bize ulasin. Mersin Yenisehir Bahcelievler'de hizmetinizdeyiz. Telefon: +90 544 303 19 18",
}

export default function IletisimPage() {
  return (
    <>
      <ContactPageContent />
      <Footer />
    </>
  )
}
