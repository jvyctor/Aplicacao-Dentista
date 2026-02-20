import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/constants"

export function CtaSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-primary overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl font-serif text-balance">
          Agende sua avaliacao hoje mesmo
        </h2>
        <p className="mt-6 text-lg text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed">
          De o primeiro passo para transformar seu sorriso. Nossa equipe esta
          pronta para atende-lo com todo cuidado e atencao que voce merece.
          A avaliacao inicial e gratuita.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Button
            asChild
            size="lg"
            className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 text-lg px-10 py-7 rounded-xl shadow-lg"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-6 w-6" />
              Agendar pelo WhatsApp
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 text-lg px-10 py-7 rounded-xl"
          >
            <a href={`tel:+${WHATSAPP_NUMBER}`}>
              <Phone className="mr-2 h-5 w-5" />
              Ligar Agora
            </a>
          </Button>
        </div>

        <p className="mt-8 text-sm text-primary-foreground/60">
          Atendimento de segunda a sexta, das 8h as 18h. Sabado das 8h as 12h.
        </p>
      </div>
    </section>
  )
}
