import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Maria Oliveira",
    city: "Sao Paulo, SP",
    rating: 5,
    text: "Fiz meu implante com o Dr. Vyctor e o resultado ficou incrivel! O atendimento e muito humanizado, me senti acolhida do inicio ao fim. Super recomendo!",
  },
  {
    name: "Carlos Mendes",
    city: "Guarulhos, SP",
    rating: 5,
    text: "Sempre tive medo de dentista, mas a equipe do Dr. Vyctor me passou tanta confianca que fiz o clareamento sem nenhum desconforto. Estou amando meu sorriso!",
  },
  {
    name: "Ana Santos",
    city: "Osasco, SP",
    rating: 5,
    text: "As lentes de contato dental mudaram minha vida! O procedimento foi rapido e o resultado natural. A clinica e moderna e muito bem equipada.",
  },
  {
    name: "Roberto Lima",
    city: "Sao Paulo, SP",
    rating: 5,
    text: "Excelente profissional! Fiz dois implantes e nao senti nada. A recuperacao foi muito mais rapida do que eu imaginava. Nota 10!",
  },
  {
    name: "Patricia Costa",
    city: "Santo Andre, SP",
    rating: 5,
    text: "Minha experiencia com ortodontia na clinica foi perfeita. Acompanhamento de perto, explicacoes claras e resultado lindo. Obrigada, doutor!",
  },
  {
    name: "Fernando Alves",
    city: "Sao Bernardo, SP",
    rating: 5,
    text: "Clinica impecavel! Tudo muito limpo, organizado e com equipamentos de ultima geracao. O Dr. Vyctor e um profissional excepcional.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Avaliacao: ${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Depoimentos
          </span>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl font-serif text-balance">
            O que nossos pacientes dizem
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A satisfacao dos nossos pacientes e o nosso maior orgulho. 
            Veja o que eles tem a dizer sobre a experiencia conosco.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <Quote className="h-8 w-8 text-primary/20 mb-3" />
              <p className="text-sm leading-relaxed text-card-foreground flex-1">
                {`"${t.text}"`}
              </p>
              <div className="mt-4 flex items-center gap-3 pt-4 border-t border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
                <StarRating rating={t.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
