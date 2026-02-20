import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

const highlights = [
  "Formado pela USP com especializacao em Implantodontia",
  "Cursos internacionais em estetica dental avancada",
  "Tecnologia de imagem 3D para planejamento de tratamentos",
  "Ambiente acolhedor e equipe multidisciplinar",
  "Materiais de alta qualidade e procedencia garantida",
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="/images/clinic-interior.jpeg"
                alt="Interior da clinica Dr. Vyctor Odontologia"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-xl bg-primary p-6 shadow-lg hidden md:block">
              <p className="text-3xl font-bold text-primary-foreground">12+</p>
              <p className="text-sm text-primary-foreground/80">Anos Transformando Sorrisos</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Sobre a Clinica
            </span>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl font-serif text-balance">
              Cuidamos do seu sorriso com dedicacao e excelencia
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              A clinica Dr. Vyctor Odontologia nasceu do desejo de oferecer um atendimento 
              odontologico diferenciado, onde cada paciente e tratado de forma unica e 
              personalizada. Com mais de 12 anos de experiencia, combinamos tecnologia 
              avancada com um atendimento verdadeiramente humanizado.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Nossa missao e devolver sorrisos com seguranca, conforto e os melhores 
              resultados. Investimos constantemente em atualizacao profissional e 
              equipamentos de ultima geracao para oferecer o que ha de melhor em 
              odontologia moderna.
            </p>

            <div className="flex flex-col gap-3 mt-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
