import { MapPin, Clock, Phone, Mail } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereco",
    details: ["Av. Paulista, 1000 - Sala 501", "Bela Vista, Sao Paulo - SP", "CEP: 01310-100"],
  },
  {
    icon: Clock,
    title: "Horario de Funcionamento",
    details: ["Segunda a Sexta: 08h as 18h", "Sabado: 08h as 12h", "Domingo: Fechado"],
  },
  {
    icon: Phone,
    title: "Telefone",
    details: ["(11) 99999-9999", "(11) 3333-3333"],
  },
  {
    icon: Mail,
    title: "E-mail",
    details: ["contato@drsilva.com.br"],
  },
]

export function LocationSection() {
  return (
    <section id="localizacao" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Onde Estamos
          </span>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl font-serif text-balance">
            Localizacao e Contato
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos em uma localizacao privilegiada e de facil acesso.
            Venha nos visitar!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <info.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-sm font-bold text-card-foreground">{info.title}</h3>
                <div className="flex flex-col gap-1">
                  {info.details.map((detail) => (
                    <p key={detail} className="text-sm text-muted-foreground">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-border shadow-sm min-h-[360px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197735367604!2d-46.65612762394026!3d-23.563273361746486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b3f3e66f26f1db!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 360 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localizacao da clinica Dr. Vyctor Odontologia"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
