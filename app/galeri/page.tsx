import { Metadata } from "next"
import { GalleryPageContent } from "@/components/gallery/gallery-page-content"

export const metadata: Metadata = {
  title: "Galeri | Saloon Merve Yilmaz",
  description: "Sac donusumleri, renklendirme, mikro kaynak ve keratin bakim sonuclarimizi inceleyin. Mersin'de profesyonel sac bakimi.",
}

export default function GaleriPage() {
  return (
    <>
      <GalleryPageContent />
    </>
  )
}
