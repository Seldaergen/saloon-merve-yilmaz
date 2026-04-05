import { Metadata } from "next"
import { MikroKaynakPageContent } from "@/components/mikro-kaynak/mikro-kaynak-page-content"

export const metadata: Metadata = {
  title: "Mikro Kaynak | Saloon Merve Yilmaz",
  description: "Mikro kaynak ile dogal uzun saclar. Dogal gorunumlu, uzun omurlu sac uzatma cozumleri. Mersin'de profesyonel mikro kaynak uygulamasi.",
}

export default function MikroKaynakPage() {
  return (
    <>
      <MikroKaynakPageContent />
    </>
  )
}
