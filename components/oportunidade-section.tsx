import { TrendingUp, Users, Smartphone, Star, ArrowUpRight } from "lucide-react"

const opportunities = [
  {
    icon: TrendingUp,
    title: "Mercado em crescimento",
    description: "O setor odontológico estético cresce 15% ao ano no Brasil",
    highlight: "15%",
  },
  {
    icon: Users,
    title: "Pacientes buscam online",
    description: "87% das pessoas pesquisam antes de escolher um dentista",
    highlight: "87%",
  },
  {
    icon: Smartphone,
    title: "Mobile first",
    description: "73% dos acessos a sites de saúde vêm de dispositivos móveis",
    highlight: "73%",
  },
  {
    icon: Star,
    title: "Diferenciação",
    description: "Apenas 12% das clínicas têm presença digital profissional",
    highlight: "12%",
  },
]

export function OportunidadeSection() {
  return (
    <section id="oportunidade" className="py-20 md:py-32 bg-[var(--beige-light)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[var(--wine)] text-xs md:text-sm tracking-[0.25em] uppercase font-semibold inline-block mb-3">
            O momento é agora
          </span>
          <h2 className="text-[var(--foreground)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold mb-4 md:mb-5 text-balance heading-premium">
            A Oportunidade
          </h2>
          <p className="text-[var(--brown-light)] max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-premium">
            Por que este é o momento ideal para transformar a presença digital da Nóbile.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {opportunities.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="card-premium p-6 md:p-7 rounded-2xl group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[var(--wine)] flex items-center justify-center group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-[var(--wine)]/20 transition-all duration-400">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-[var(--beige)]" />
                  </div>
                  <span className="text-[var(--wine)] font-heading font-bold text-2xl md:text-3xl">
                    {item.highlight}
                  </span>
                </div>
                <h3 className="text-[var(--foreground)] font-semibold mb-2 text-base md:text-lg">{item.title}</h3>
                <p className="text-[var(--brown-light)] text-sm md:text-base leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 md:mt-16 bg-gradient-to-br from-[var(--wine)] to-[var(--wine-dark)] rounded-2xl p-8 md:p-12 lg:p-14 relative overflow-hidden shadow-xl shadow-[var(--wine)]/20">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[var(--gold)]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[var(--beige)]/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-[var(--beige)] text-xl md:text-2xl lg:text-3xl font-heading font-medium leading-relaxed text-center md:text-left max-w-2xl italic">
              "A presença digital não é mais um diferencial — é uma necessidade. Quem não está online, está invisível."
            </p>
            <div className="flex-shrink-0">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[var(--beige)]/15 flex items-center justify-center backdrop-blur-sm border border-[var(--beige)]/10">
                <ArrowUpRight className="w-7 h-7 md:w-9 md:h-9 text-[var(--beige)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
