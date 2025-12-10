"use client"

import { useState, useEffect } from "react"
import { Home, Users, Lightbulb, FileText, Sparkles, MessageSquare, ArrowRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "sobre", label: "Sobre", icon: Users },
  { id: "oportunidade", label: "Oportunidade", icon: Lightbulb },
  { id: "proposta", label: "Proposta", icon: FileText },
  { id: "transformacao", label: "Transformação", icon: Sparkles },
  { id: "depoimentos", label: "Depoimentos", icon: MessageSquare },
  { id: "proximo-passo", label: "Próximo Passo", icon: ArrowRight },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState("inicio")

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 150

      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop
          const sectionHeight = section.offsetHeight
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveItem(navItems[index].id)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (id: string) => {
    setActiveItem(id)
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-lg bg-[var(--wine)]/95 backdrop-blur-md text-[var(--beige)] shadow-lg transition-all duration-400 hover:bg-[var(--wine-dark)] active:scale-95",
          isOpen && "bg-[var(--wine-dark)]",
        )}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      >
        <div className="relative w-5 h-5">
          <Menu
            className={cn(
              "w-5 h-5 absolute transition-all duration-300",
              isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0",
            )}
          />
          <X
            className={cn(
              "w-5 h-5 absolute transition-all duration-300",
              isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90",
            )}
          />
        </div>
      </button>

      <div
        className={cn(
          "lg:hidden fixed inset-0 bg-[var(--wine-dark)]/60 backdrop-blur-md z-30 transition-all duration-400",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-64 lg:w-[72px] bg-gradient-to-b from-[var(--wine)] to-[var(--wine-dark)] z-40 transition-all duration-400 ease-out",
          "flex flex-col items-center py-8 lg:py-10",
          "shadow-2xl shadow-[var(--wine-dark)]/30",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="mb-10 lg:mb-12 px-4">
          <div className="w-12 h-12 lg:w-11 lg:h-11 rounded-xl bg-[var(--beige)] flex items-center justify-center shadow-lg transition-all duration-400 hover:scale-105 hover:shadow-xl hover:shadow-[var(--beige)]/20 group">
            <span className="text-[var(--wine)] font-heading text-xl lg:text-lg font-bold group-hover:scale-110 transition-transform duration-300">
              N
            </span>
          </div>
        </div>

        <div className="w-8 h-px bg-[var(--beige)]/10 mb-6 hidden lg:block" />

        <nav className="flex-1 w-full px-3 lg:px-2 overflow-y-auto">
          <ul className="space-y-1.5 lg:space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      "w-full flex items-center gap-4 lg:justify-center px-4 lg:px-0 py-3.5 lg:py-3 rounded-lg lg:rounded-xl transition-all duration-300 group relative",
                      activeItem === item.id
                        ? "bg-[var(--beige)] text-[var(--wine)] shadow-lg shadow-[var(--beige)]/20"
                        : "text-[var(--beige)]/70 hover:bg-[var(--beige)]/10 hover:text-[var(--beige)]",
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Icon
                      className={cn(
                        "w-[18px] h-[18px] flex-shrink-0 transition-all duration-300",
                        activeItem === item.id
                          ? "scale-110"
                          : "group-hover:scale-105 group-hover:translate-x-0.5 lg:group-hover:translate-x-0",
                      )}
                    />
                    <span className="lg:hidden text-sm font-medium tracking-wide">{item.label}</span>

                    <span className="hidden lg:flex absolute left-full ml-4 px-3 py-2 bg-[var(--wine-dark)] text-[var(--beige)] text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl items-center gap-2 border border-[var(--beige)]/10">
                      {item.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-auto px-4 flex flex-col items-center gap-4">
          <div className="w-8 h-px bg-[var(--beige)]/10 rounded-full" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[var(--beige)]/30 text-[10px] font-medium tracking-[0.2em] hidden lg:block">
              NÓBILE
            </span>
            <span className="text-[var(--beige)]/20 text-[9px] tracking-wider hidden lg:block">2025</span>
          </div>
        </div>
      </aside>
    </>
  )
}
