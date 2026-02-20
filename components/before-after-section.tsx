"use client"

import { useState } from "react"
import Image from "next/image"

const cases = [
  {
    id: 1,
    title: "Implante Dentario Completo",
    description: "Paciente recuperou a funcao mastigatoria e a estetica com implantes de titanio.",
    beforeImage: "/images/before-case-1.svg",
    afterImage: "/images/after-case-1.svg",
  },
  {
    id: 2,
    title: "Clareamento Profissional",
    description: "Resultado visivel logo nas primeiras sessoes com tecnica a laser.",
    beforeImage: "/images/before-case-2.svg",
    afterImage: "/images/after-case-2.svg",
  },
  {
    id: 3,
    title: "Lentes de Contato Dental",
    description: "Sorriso harmonico e natural com facetas de porcelana ultrafinas.",
    beforeImage: "/images/before-case-3.svg",
    afterImage: "/images/after-case-3.svg",
  },
  {
    id: 4,
    title: "Implante Dental - Caso Real",
    description: "Paciente real que recuperou sua auto estima e qualidade de vida com implante dentario profissional.",
    beforeImage: "/images/dentist-procedure.svg",
    afterImage: "/images/after-case-1.svg",
  },
]

export function BeforeAfterSection() {
  const [activeCase, setActiveCase] = useState(0)

  return (
    <section id="resultados" className="py-20 lg:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Resultados Reais
          </span>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl font-serif text-balance">
            Antes e Depois
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira alguns dos resultados obtidos por nossos pacientes.
            Todos os procedimentos seguem as normas do CRO.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex flex-col gap-3 lg:w-1/3">
            {cases.map((c, index) => (
              <button
                key={c.id}
                onClick={() => setActiveCase(index)}
                className={`text-left rounded-xl p-5 transition-all border ${
                  activeCase === index
                    ? "bg-card border-primary shadow-md"
                    : "bg-transparent border-transparent hover:bg-card/50"
                }`}
              >
                <h3 className={`font-bold text-base ${activeCase === index ? "text-primary" : "text-foreground"}`}>
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              </button>
            ))}
          </div>

          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-center">
                  Antes
                </span>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                  <Image
                    src={cases[activeCase].beforeImage}
                    alt={`Antes - ${cases[activeCase].title}`}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                    quality={85}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground text-center">
                  Depois
                </span>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-primary/20">
                  <Image
                    src={cases[activeCase].afterImage}
                    alt={`Depois - ${cases[activeCase].title}`}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover"
                    quality={85}
                  />
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              * Resultados podem variar de paciente para paciente. Imagens meramente ilustrativas conforme normas do CRO.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
