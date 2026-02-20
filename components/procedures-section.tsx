import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_NUMBER, createWhatsAppMessage } from "@/lib/constants"

const procedures = [
  {
    title: "Implantes Dentarios",
    description:
      "Recupere dentes perdidos com implantes de titanio de ultima geracao. Procedimento seguro, rapido e com resultados duradouros.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m-8-9H3m18 0h-1M5.636 5.636l.707.707M17.657 17.657l.707.707M5.636 18.364l.707-.707M17.657 6.343l.707-.707" />
      </svg>
    ),
    tag: "Mais Procurado",
  },
  {
    title: "Clareamento Dental",
    description:
      "Dentes brancos e naturais com clareamento profissional. Tecnica segura que devolve a luminosidade do seu sorriso.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    tag: null,
  },
  {
    title: "Ortodontia",
    description:
      "Alinhamento dentario com aparelhos modernos e discretos. Opcoes com aparelho fixo, movel ou alinhadores invisiveis.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    tag: null,
  },
  {
    title: "Lentes de Contato Dental",
    description:
      "Transforme seu sorriso com facetas ultrafinas de porcelana. Resultado estetico impressionante e minimamente invasivo.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    tag: "Estetica",
  },
]

export function ProceduresSection() {
  return (
    <section id="procedimentos" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Nossos Servicos
          </span>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl font-serif text-balance">
            Procedimentos em Destaque
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos os melhores tratamentos odontologicos com tecnologia avancada
            e profissionais altamente qualificados.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {procedures.map((proc) => (
            <div
              key={proc.title}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
            >
              {proc.tag && (
                <span className="absolute -top-3 left-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {proc.tag}
                </span>
              )}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {proc.icon}
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-2">{proc.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground flex-1">{proc.description}</p>
              <Button asChild variant="ghost" className="mt-4 justify-start px-0 text-primary hover:text-primary/80 hover:bg-transparent">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${createWhatsAppMessage(`Ola! Tenho interesse em ${proc.title}. Pode me dar mais informacoes?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Saiba mais
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
