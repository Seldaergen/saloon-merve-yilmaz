import type { Metadata } from "next"
import { KeratinPageContent } from "@/components/keratin/keratin-page-content"

export const metadata: Metadata = {
  title: "Keratin Bakım | Saloon Merve Yılmaz",
  description:
    "Saloon Merve Yılmaz’da keratin bakım ile saçınıza daha pürüzsüz, parlak ve sağlıklı bir görünüm kazandırın. Mersin’de profesyonel keratin bakım uygulaması.",
}

export default function KeratinPage() {
  return <KeratinPageContent />
}