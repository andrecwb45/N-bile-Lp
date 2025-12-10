"use client"

import { Eye, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function ProximoPassoSection() {
  const whatsappNumber = "5542991288461"
  const whatsappLink = `https://wa.me/${whatsappNumber}`

  return (
    <section
      id="proximo-passo"
      className="py-24 md:py-36 bg-gradient-to-br from-[var(--wine)] via-[var(--wine-dark)] to-[var(--wine)] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[var(--gold)]/8 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--beige)]/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--beige)]/[0.02] rounded-full" />
        <div className="absolute top-20 right-1/4 w-px h-24 bg-gradient-to-b from-transparent via-[var(--beige)]/10 to-transparent" />
        <div className="absolute bottom-20 left-1/3 w-px h-32 bg-gradient-to-t from-transparent via-[var(--beige)]/10 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[var(--beige)]/10 rounded-full mb-6 md:mb-8 backdrop-blur-sm border border-[var(--beige)]/10">
          <Sparkles className="w-4 h-4 text-[var(--gold-light)]" />
          <span className="text-[var(--beige)]/90 text-xs md:text-sm font-medium tracking-wide">Vamos começar</span>
        </div>

        <h2 className="text-[var(--beige)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold mb-5 md:mb-6 text-balance heading-premium">
          Vamos dar vida ao novo sorriso digital da Nóbile?
        </h2>
        <p className="text-[var(--beige)]/75 max-w-2xl mx-auto text-base md:text-lg lg:text-xl mb-12 md:mb-14 leading-relaxed text-premium">
          Estamos prontos para criar uma presença digital à altura da excelência da Nóbile. Veja o protótipo completo ou
          converse diretamente conosco.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-[var(--beige)] text-[var(--wine)] hover:bg-[var(--beige-light)] px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-semibold transition-all duration-400 hover:scale-[1.03] shadow-xl hover:shadow-2xl hover:shadow-[var(--beige)]/20 rounded-xl group"
          >
            <Eye className="w-5 h-5 mr-2.5" />
            Quero ver meu site pronto
            <ArrowRight className="w-5 h-5 ml-2.5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-2 border-green-500/60 text-[var(--beige)] hover:bg-green-600 px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-semibold transition-all duration-400 bg-green-600/20 hover:border-green-500 rounded-xl group"
            asChild
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-5 h-5 mr-2.5" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>

        <p className="mt-6 text-[var(--beige)]/50 text-sm">
          Ou ligue:{" "}
          <a href="tel:+5542991288461" className="hover:text-[var(--beige)]/80 transition-colors">
            (42) 99128-8461
          </a>
        </p>

        <div className="mt-16 md:mt-20 flex justify-center items-center gap-3">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[var(--beige)]/30" />
          <div className="w-2 h-2 rounded-full bg-[var(--beige)]/30" />
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--beige)]/50" />
          <div className="w-3 h-3 rounded-full bg-[var(--beige)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--beige)]/50" />
          <div className="w-2 h-2 rounded-full bg-[var(--beige)]/30" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[var(--beige)]/30" />
        </div>
      </div>
    </section>
  )
}
