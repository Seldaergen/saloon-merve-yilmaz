import { Metadata } from "next"
import { ServicesPageContent } from "@/components/services/services-page-content"

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Saloon Merve Yilmaz",
  description: "Sac kesimi, boyama, ombre, keratin bakim, mikro kaynak, fon, topuz, makyaj ve manikur pedikur hizmetlerimiz.",
}

export default function HizmetlerPage() {
  return (
    <>
      <ServicesPageContent />
    </>
  )
}
