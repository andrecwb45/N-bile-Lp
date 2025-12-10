import { ArrowRight, Calendar, Heart, TrendingUp, X, Check, Monitor, Sparkles, Users } from "lucide-react"

const beforeItems = [
  { text: "Site desatualizado ou inexistente", icon: Monitor },
  { text: "Dificuldade em ser encontrado online", icon: TrendingUp },
  { text: "Dependência de indicações", icon: Users },
  { text: "Comunicação visual inconsistente", icon: Sparkles },
]

const afterItems = [
  { text: "Presença digital profissional e moderna", icon: Monitor },
  { text: "Visibilidade no Google e redes sociais", icon: TrendingUp },
  { text: "Fluxo constante de novos pacientes", icon: Users },
  { text: "Marca forte e reconhecível", icon: Sparkles },
]

const impacts = [
  {
    icon: Calendar,
    title: "Mais agendamentos",
    description: "Aumento de até 40% nas consultas através do site",
    metric: "+40%",
  },
  {
    icon: Heart,
    title: "Mais confiança",
    description: "Pacientes chegam já convencidos do seu trabalho",
    metric: "100%",
  },
  {
    icon: TrendingUp,
    title: "Mais ticket médio",
    description: "Valorização percebida eleva o valor dos tratamentos",
    metric: "+25%",
  },
]

export function TransformacaoSection() {
  return (
    <section id="transformacao" className="py-20 md:py-32 bg-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[var(--wine)] text-xs md:text-sm tracking-[0.25em] uppercase font-semibold inline-block mb-3">
            Resultados reais
          </span>
          <h2 className="text-[var(--foreground)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-balance heading-premium">
            A Transformação
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 mb-14 md:mb-20">
          {/* Before */}
          <div className="bg-[var(--muted)] rounded-2xl p-7 md:p-9 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--muted-foreground)]/5 rounded-full blur-[60px] translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--muted-foreground)]/15 rounded-full text-[var(--muted-foreground)] text-xs md:text-sm font-semibold mb-6 md:mb-8">
                <X className="w-3.5 h-3.5" />
                Antes
              </div>
              <ul className="space-y-4 md:space-y-5">
                {beforeItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-xl bg-[var(--muted-foreground)]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[var(--muted-foreground)]" />
                      </div>
                      <span className="text-[var(--muted-foreground)] text-base md:text-lg leading-relaxed">
                        {item.text}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          {/* After */}
          <div className="bg-gradient-to-br from-[var(--wine)] to-[var(--wine-dark)] rounded-2xl p-7 md:p-9 relative overflow-hidden shadow-xl shadow-[var(--wine)]/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--gold)]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--beige)]/5 rounded-full blur-[60px] -translate-x-1/2 translate-y-1/2" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--beige)]/15 rounded-full text-[var(--beige)] text-xs md:text-sm font-semibold mb-6 md:mb-8">
                <Check className="w-3.5 h-3.5" />
                Depois
              </div>
              <ul className="space-y-4 md:space-y-5">
                {afterItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-xl bg-[var(--beige)] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[var(--wine)]" />
                      </div>
                      <span className="text-[var(--beige)] text-base md:text-lg leading-relaxed">{item.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-14 md:mb-20">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[var(--wine)] flex items-center justify-center shadow-xl shadow-[var(--wine)]/30 hover:scale-105 transition-transform duration-400 cursor-default">
            <ArrowRight className="w-7 h-7 md:w-9 md:h-9 text-[var(--beige)]" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {impacts.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="card-premium p-7 md:p-9 text-center rounded-2xl group">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[var(--beige)] flex items-center justify-center mx-auto mb-4 md:mb-5 group-hover:scale-105 group-hover:shadow-lg transition-all duration-400">
                  <Icon className="w-7 h-7 md:w-9 md:h-9 text-[var(--wine)]" />
                </div>
                <span className="text-[var(--wine)] font-heading font-bold text-3xl md:text-4xl block mb-2 md:mb-3">
                  {item.metric}
                </span>
                <h3 className="text-[var(--foreground)] text-lg md:text-xl font-heading font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-[var(--brown-light)] text-sm md:text-base leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
