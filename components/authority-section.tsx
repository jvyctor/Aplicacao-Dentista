import { Shield, Clock, Users, Award } from "lucide-react"

const stats = [
  {
    icon: Clock,
    value: "12+",
    label: "Anos de Experiencia",
  },
  {
    icon: Award,
    value: "Especialista",
    label: "em Implantodontia",
  },
  {
    icon: Users,
    value: "2.000+",
    label: "Pacientes Atendidos",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Atendimento Humanizado",
  },
]

export function AuthoritySection() {
  return (
    <section className="relative -mt-1 bg-primary py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-foreground/10">
                <stat.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground lg:text-3xl">{stat.value}</p>
                <p className="text-sm text-primary-foreground/80">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
