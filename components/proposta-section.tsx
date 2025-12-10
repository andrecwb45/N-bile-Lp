import {
  Layout,
  Grid3X3,
  ImageIcon,
  MessageSquareQuote,
  MousePointerClick,
  Check,
  Zap,
  Globe,
  Palette,
  Monitor,
  Smartphone,
} from "lucide-react"

const wireframes = [
  {
    icon: Layout,
    title: "Hero Impactante",
    description: "Primeira impressão cinematográfica com chamada para ação clara",
  },
  {
    icon: Grid3X3,
    title: "Serviços",
    description: "Apresentação elegante de implantes, lentes e alinhadores",
  },
  {
    icon: ImageIcon,
    title: "Antes & Depois",
    description: "Galeria de transformações reais para gerar confiança",
  },
  {
    icon: MessageSquareQuote,
    title: "Avaliações",
    description: "Depoimentos de pacientes satisfeitos com resultados",
  },
  {
    icon: MousePointerClick,
    title: "Conversão",
    description: "CTAs estratégicos para WhatsApp e agendamento",
  },
]

const features = [
  { icon: Globe, text: "Layout responsivo para todos os dispositivos" },
  { icon: Zap, text: "Carregamento otimizado em menos de 3 segundos" },
  { icon: Check, text: "SEO estruturado para aparecer no Google" },
  { icon: MessageSquareQuote, text: "Integração direta com WhatsApp Business" },
  { icon: Palette, text: "Cores e tipografia alinhadas à marca Nóbile" },
]

export function PropostaSection() {
  return (
    <section id="proposta" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[var(--wine)] text-xs md:text-sm tracking-[0.25em] uppercase font-semibold inline-block mb-3">
            Nossa visão
          </span>
          <h2 className="text-[var(--foreground)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold mb-4 md:mb-5 text-balance heading-premium">
            A Proposta
          </h2>
          <p className="text-[var(--brown-light)] max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-premium">
            Um site que traduz a excelência do atendimento presencial em presença digital.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-5 mb-14 md:mb-16">
          {wireframes.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="card-premium p-5 md:p-6 rounded-xl group text-center">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[var(--cream)] flex items-center justify-center mb-3 md:mb-4 mx-auto group-hover:bg-[var(--wine)] transition-all duration-400 group-hover:shadow-lg group-hover:shadow-[var(--wine)]/20">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-[var(--wine)] group-hover:text-[var(--beige)] transition-colors duration-400" />
                </div>
                <h3 className="text-[var(--foreground)] font-semibold text-sm md:text-base mb-1.5">{item.title}</h3>
                <p className="text-[var(--brown-light)] text-xs md:text-sm leading-relaxed hidden sm:block">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
            <h3 className="text-[var(--foreground)] text-2xl md:text-3xl font-heading font-semibold heading-premium">
              Design pensado para converter
            </h3>
            <ul className="space-y-4 md:space-y-5">
              {features.map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={index} className="flex items-start gap-4 group">
                    <div className="w-7 h-7 rounded-lg bg-[var(--wine)] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-3.5 h-3.5 text-[var(--beige)]" />
                    </div>
                    <span className="text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative order-1 lg:order-2">
            {/* Desktop mockup */}
            <div className="bg-gradient-to-br from-[var(--beige)] to-[var(--beige-dark)] rounded-2xl p-4 md:p-5 shadow-2xl shadow-[var(--brown)]/10">
              <div className="bg-white rounded-xl overflow-hidden shadow-inner">
                <div className="h-4 md:h-5 bg-[var(--muted)] flex items-center gap-2 px-3 md:px-4">
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-400" />
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-green-400" />
                  <div className="flex-1 flex justify-center">
                    <div className="w-32 md:w-40 h-2 bg-[var(--border)] rounded-full" />
                  </div>
                </div>
                <img
                  src="/modern-dental-website-mockup-elegant-wine-color-sc.jpg"
                  alt="Mockup do site Nóbile Odontologia - Desktop"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 md:-right-8 w-24 md:w-32">
              <div className="bg-[var(--foreground)] rounded-2xl p-1.5 shadow-2xl">
                <div className="bg-white rounded-xl overflow-hidden">
                  <div className="h-2 bg-[var(--foreground)] flex justify-center items-end pb-0.5">
                    <div className="w-8 h-1 bg-[var(--muted)] rounded-full" />
                  </div>
                  <img
                    src="/modern-dental-website-mockup-elegant-wine-color-sc.jpg"
                    alt="Mockup do site Nóbile Odontologia - Mobile"
                    className="w-full aspect-[9/16] object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -top-3 md:-top-5 -left-3 md:-left-5 bg-[var(--wine)] text-[var(--beige)] px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold shadow-lg flex items-center gap-2">
              <Monitor className="w-3.5 h-3.5" />
              <span>+</span>
              <Smartphone className="w-3 h-3" />
              <span className="ml-1">Responsivo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
