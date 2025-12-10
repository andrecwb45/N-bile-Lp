import { Clock, MapPin, Car, Users, Sparkles } from "lucide-react"

export function SobreSection() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14 md:mb-20">
          <span className="text-[var(--wine)] text-xs md:text-sm tracking-[0.25em] uppercase font-semibold inline-block mb-3">
            Conheça
          </span>
          <h2 className="text-[var(--foreground)] text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-balance heading-premium">
            Sobre a Nóbile
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div className="card-premium p-7 md:p-9 rounded-2xl">
              <div className="flex items-center gap-4 mb-5">
                <div className="p-2.5 rounded-xl bg-[var(--wine)]/10">
                  <Sparkles className="w-5 h-5 text-[var(--wine)]" />
                </div>
                <h3 className="text-[var(--wine)] text-xl md:text-2xl font-heading font-semibold">
                  Expertise em Sorrisos
                </h3>
              </div>
              <p className="text-[var(--muted-foreground)] leading-[1.8] text-base md:text-lg text-premium">
                A Nóbile Odontologia é referência em tratamentos que transformam sorrisos e vidas. Nossa equipe é
                especializada em <strong className="text-[var(--foreground)] font-medium">implantes dentários</strong>,
                <strong className="text-[var(--foreground)] font-medium"> lentes de contato dental</strong> e
                <strong className="text-[var(--foreground)] font-medium"> alinhadores ortodônticos</strong>. Cada
                paciente recebe um plano de tratamento personalizado, com foco em resultados naturais e duradouros.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <div className="card-premium p-5 md:p-6 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[var(--beige)]">
                    <Clock className="w-5 h-5 text-[var(--wine)]" />
                  </div>
                  <div>
                    <h4 className="text-[var(--foreground)] font-semibold mb-1.5 text-base">Horário</h4>
                    <p className="text-[var(--brown-light)] text-sm leading-relaxed">
                      Segunda a Sexta
                      <br />
                      8h às 18h
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-premium p-5 md:p-6 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[var(--beige)]">
                    <MapPin className="w-5 h-5 text-[var(--wine)]" />
                  </div>
                  <div>
                    <h4 className="text-[var(--foreground)] font-semibold mb-1.5 text-base">Localização</h4>
                    <p className="text-[var(--brown-light)] text-sm leading-relaxed">
                      Endereço da clínica
                      <br />
                      Centro, Cidade - UF
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-premium p-5 md:p-6 rounded-xl sm:col-span-2">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[var(--beige)]">
                    <Car className="w-5 h-5 text-[var(--wine)]" />
                  </div>
                  <div>
                    <h4 className="text-[var(--foreground)] font-semibold mb-1.5 text-base">Comodidades</h4>
                    <p className="text-[var(--brown-light)] text-sm leading-relaxed">
                      Estacionamento gratuito • Ambiente climatizado • Wi-Fi disponível • Café cortesia
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/5] md:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-[var(--wine)]/10">
              <img
                src="/modern-dental-clinic-interior-elegant-warm-lightin.jpg"
                alt="Interior da clínica Nóbile Odontologia"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 md:-bottom-7 -left-5 md:-left-7 w-28 md:w-36 h-28 md:h-36 bg-[var(--wine)]/8 rounded-2xl -z-10" />
            <div className="absolute -top-5 md:-top-7 -right-5 md:-right-7 w-24 md:w-28 h-24 md:h-28 bg-[var(--beige)] rounded-2xl -z-10" />

            <div className="absolute -bottom-4 right-6 md:right-10 bg-white rounded-xl px-5 py-4 shadow-xl border border-[var(--border)] flex items-center gap-4">
              <div className="p-2.5 rounded-xl bg-[var(--wine)]">
                <Users className="w-5 h-5 text-[var(--beige)]" />
              </div>
              <div>
                <p className="text-[var(--foreground)] font-heading font-bold text-lg">+2.000</p>
                <p className="text-[var(--brown-light)] text-xs">Pacientes atendidos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
