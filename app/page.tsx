import { Sidebar } from "@/components/sidebar"
import { HeroSection } from "@/components/hero-section"
import { SobreSection } from "@/components/sobre-section"
import { OportunidadeSection } from "@/components/oportunidade-section"
import { PropostaSection } from "@/components/proposta-section"
import { TransformacaoSection } from "@/components/transformacao-section"
import { DepoimentosSection } from "@/components/depoimentos-section"
import { ProximoPassoSection } from "@/components/proximo-passo-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-0 lg:ml-[72px]">
        <HeroSection />
        <SobreSection />
        <OportunidadeSection />
        <PropostaSection />
        <TransformacaoSection />
        <DepoimentosSection />
        <ProximoPassoSection />
        <Footer />
      </main>
    </div>
  )
}
