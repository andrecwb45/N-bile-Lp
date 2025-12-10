import { Mail, MapPin, Clock, Instagram } from "lucide-react"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function Footer() {
  const whatsappNumber = "5542991288461"
  const whatsappLink = `https://wa.me/${whatsappNumber}`

  return (
    <footer className="bg-[var(--wine-dark)] py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-16 mb-12 md:mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[var(--beige)] flex items-center justify-center">
                <span className="text-[var(--wine)] font-heading text-xl md:text-2xl font-bold">N</span>
              </div>
              <div>
                <h3 className="text-[var(--beige)] font-heading text-xl md:text-2xl font-semibold">Nóbile</h3>
                <p className="text-[var(--beige)]/50 text-sm">Odontologia</p>
              </div>
            </div>
            <p className="text-[var(--beige)]/60 text-sm md:text-base leading-[1.8] max-w-xs text-premium">
              Transformando sorrisos com expertise, tecnologia e atendimento humanizado. Cada paciente é único, cada
              tratamento é personalizado.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[var(--beige)] font-semibold mb-5 text-base md:text-lg">Contato</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-[var(--beige)]/60 text-sm md:text-base group hover:text-[var(--beige)]/90 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-[var(--beige)]/10 group-hover:bg-green-600/20 transition-colors">
                    <WhatsAppIcon className="w-4 h-4 flex-shrink-0 group-hover:text-green-400 transition-colors" />
                  </div>
                  <span>(42) 99128-8461</span>
                </a>
              </li>
              <li className="flex items-center gap-4 text-[var(--beige)]/60 text-sm md:text-base group hover:text-[var(--beige)]/80 transition-colors cursor-default">
                <div className="p-2 rounded-lg bg-[var(--beige)]/10 group-hover:bg-[var(--beige)]/15 transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                </div>
                <span className="break-all">contato@nobileodontologia.com.br</span>
              </li>
              <li className="flex items-start gap-4 text-[var(--beige)]/60 text-sm md:text-base group hover:text-[var(--beige)]/80 transition-colors cursor-default">
                <div className="p-2 rounded-lg bg-[var(--beige)]/10 group-hover:bg-[var(--beige)]/15 transition-colors mt-0.5">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                </div>
                <span>
                  Endereço da clínica
                  <br />
                  Centro, Cidade - UF
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-[var(--beige)] font-semibold mb-5 text-base md:text-lg">Horário de Atendimento</h4>
            <div className="flex items-start gap-4 text-[var(--beige)]/60 text-sm md:text-base mb-8">
              <div className="p-2 rounded-lg bg-[var(--beige)]/10">
                <Clock className="w-4 h-4 flex-shrink-0" />
              </div>
              <div className="leading-relaxed">
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábados: Mediante agendamento</p>
              </div>
            </div>

            <h4 className="text-[var(--beige)] font-semibold mb-4 text-base md:text-lg">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/AF.devs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[var(--beige)]/10 flex items-center justify-center text-[var(--beige)]/60 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:text-white transition-all duration-300 hover:scale-105"
                aria-label="Instagram AF.devs"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[var(--beige)]/10 flex items-center justify-center text-[var(--beige)]/60 hover:bg-green-600 hover:text-white transition-all duration-300 hover:scale-105"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 md:pt-10 border-t border-[var(--beige)]/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-[var(--beige)]/40 text-sm">© 2025 Nóbile Odontologia. Todos os direitos reservados.</p>
            <a
              href="https://instagram.com/AF.devs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--beige)]/40 text-sm hover:text-[var(--beige)]/70 transition-colors"
            >
              Desenvolvido por <span className="font-medium">AF.devs</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
