import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    role: "Paciente há 3 anos",
    content: "A Nóbile transformou meu sorriso e minha autoestima. O atendimento é impecável do início ao fim.",
    rating: 5,
  },
  {
    name: "João Santos",
    role: "Paciente de implantes",
    content: "Profissionalismo e carinho em cada consulta. Recomendo de olhos fechados para quem busca qualidade.",
    rating: 5,
  },
  {
    name: "Ana Costa",
    role: "Paciente de lentes",
    content:
      "Minhas lentes de contato dental ficaram perfeitas. A equipe é atenciosa e o resultado superou minhas expectativas.",
    rating: 5,
  },
]

export function DepoimentosSection() {
  return (
    <section id="depoimentos" className="py-20 md:py-32 bg-[var(--beige-light)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[var(--wine)] text-xs md:text-sm tracking-[0.25em] uppercase font-semibold inline-block mb-3">
            O que dizem
          </span>
          <h2 className="text-[var(--foreground)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold mb-4 md:mb-5 text-balance heading-premium">
            Depoimentos
          </h2>
          <p className="text-[var(--brown-light)] max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-premium">
            A confiança dos pacientes é o maior reconhecimento do nosso trabalho.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-premium p-7 md:p-9 rounded-2xl relative">
              <div className="absolute -top-4 md:-top-5 left-7 md:left-9">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[var(--wine)] flex items-center justify-center shadow-lg shadow-[var(--wine)]/30">
                  <Quote className="w-4 h-4 md:w-5 md:h-5 text-[var(--beige)]" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 md:mb-5 pt-4 md:pt-5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-[var(--muted-foreground)] leading-[1.8] mb-6 md:mb-8 italic text-base md:text-lg text-premium">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[var(--beige)] flex items-center justify-center">
                  <span className="text-[var(--wine)] font-heading font-bold text-lg md:text-xl">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="text-[var(--foreground)] font-semibold text-base md:text-lg">{testimonial.name}</h4>
                  <p className="text-[var(--brown-light)] text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
