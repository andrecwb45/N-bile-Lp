"use client"

import { MessageCircle, Award, Shield, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToProposal = () => {
    const element = document.getElementById("proposta")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(145deg, var(--wine) 0%, var(--wine-dark) 35%, var(--wine) 65%, var(--brown) 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 md:right-20 w-56 md:w-80 h-56 md:h-80 bg-[var(--gold)]/8 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-32 left-10 md:left-20 w-72 md:w-[450px] h-72 md:h-[450px] bg-[var(--beige)]/5 rounded-full blur-[120px] animate-float animation-delay-500" />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-[var(--gold-light)]/5 rounded-full blur-[80px] animate-float animation-delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[var(--beige)]/[0.02] rounded-full" />
        {/* Linhas decorativas sutis */}
        <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-transparent via-[var(--beige)]/10 to-transparent" />
        <div className="absolute bottom-0 right-1/3 w-px h-40 bg-gradient-to-t from-transparent via-[var(--beige)]/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-6 text-center py-24 md:py-32">
        <div className="mb-8 md:mb-10 animate-scale-in">
          <div className="inline-flex items-center justify-center w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-[var(--beige)] shadow-2xl shadow-[var(--beige)]/20 ring-1 ring-[var(--beige)]/30 animate-pulse-glow">
            <span className="text-[var(--wine)] font-heading text-4xl md:text-5xl font-bold">N</span>
          </div>
        </div>

        <h2 className="text-[var(--beige)]/80 text-xs md:text-sm tracking-[0.35em] uppercase mb-6 md:mb-8 animate-fade-in animation-delay-200 opacity-0 font-medium">
          Nóbile Odontologia
        </h2>

        <h1 className="text-[var(--beige)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-semibold leading-[1.1] mb-4 md:mb-5 animate-fade-in-up animation-delay-300 opacity-0 text-balance px-2 heading-premium">
          Uma marca bonita merece uma presença digital à altura.
        </h1>

        <p className="text-[var(--gold-light)] text-lg md:text-xl lg:text-2xl font-heading font-medium mb-6 md:mb-8 animate-fade-in-up animation-delay-400 opacity-0 italic">
          "Seu sorriso merece o melhor. Sua marca também."
        </p>

        <p className="text-[var(--beige)]/75 text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-10 md:mb-12 animate-fade-in-up animation-delay-500 opacity-0 leading-relaxed px-4 text-premium">
          Especialistas em implantes, lentes de contato dental e alinhadores — atendimento humanizado que transforma
          sorrisos e vidas.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-12 md:mb-14 animate-fade-in-up animation-delay-600 opacity-0">
          <div className="flex items-center gap-2.5 text-[var(--beige)]/60 text-sm group cursor-default hover:text-[var(--beige)]/80 transition-colors duration-300">
            <div className="p-1.5 rounded-lg bg-[var(--beige)]/10 group-hover:bg-[var(--beige)]/15 transition-colors duration-300">
              <Award className="w-4 h-4" />
            </div>
            <span className="font-medium">+10 anos de experiência</span>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 text-[var(--beige)]/60 text-sm group cursor-default hover:text-[var(--beige)]/80 transition-colors duration-300">
            <div className="p-1.5 rounded-lg bg-[var(--beige)]/10 group-hover:bg-[var(--beige)]/15 transition-colors duration-300">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-medium">Tecnologia de ponta</span>
          </div>
          <div className="flex items-center gap-2.5 text-[var(--beige)]/60 text-sm group cursor-default hover:text-[var(--beige)]/80 transition-colors duration-300">
            <div className="p-1.5 rounded-lg bg-[var(--beige)]/10 group-hover:bg-[var(--beige)]/15 transition-colors duration-300">
              <Heart className="w-4 h-4" />
            </div>
            <span className="font-medium">Atendimento humanizado</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 animate-fade-in-up animation-delay-700 opacity-0 px-4">
          <Button
            onClick={scrollToProposal}
            size="lg"
            className="w-full sm:w-auto bg-[var(--beige)] text-[var(--wine)] hover:bg-[var(--beige-light)] px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-semibold transition-all duration-400 hover:scale-[1.03] shadow-xl hover:shadow-2xl hover:shadow-[var(--beige)]/20 rounded-xl"
          >
            Ver Proposta
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-2 border-[var(--beige)]/40 text-[var(--beige)] hover:bg-[var(--beige)]/10 px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-semibold transition-all duration-400 bg-transparent hover:border-[var(--beige)]/60 rounded-xl"
            asChild
          >
            <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2.5" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>

        <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animation-delay-800 opacity-0">
          <span className="text-[var(--beige)]/40 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-[var(--beige)]/30 flex justify-center p-2">
            <div className="w-1 h-2 bg-[var(--beige)]/50 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
