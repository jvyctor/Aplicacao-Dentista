import Link from "next/link"

const footerLinks = {
  procedimentos: [
    { label: "Implantes Dentarios", href: "#procedimentos" },
    { label: "Clareamento Dental", href: "#procedimentos" },
    { label: "Ortodontia", href: "#procedimentos" },
    { label: "Lentes de Contato Dental", href: "#procedimentos" },
  ],
  clinica: [
    { label: "Sobre Nos", href: "#sobre" },
    { label: "Equipe", href: "#sobre" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Localizacao", href: "#localizacao" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-5l-3.5 3.5L6 13.5 12 7.5l6 6-1.5 1.5L13 11.5v5h-2z" fill="currentColor"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight text-background font-serif">Dr. Vyctor</span>
                <span className="text-xs tracking-wider text-background/60 uppercase">Odontologia</span>
              </div>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              Cuidando do seu sorriso com tecnologia, seguranca e atendimento humanizado 
              ha mais de 12 anos.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-background mb-4 uppercase tracking-wider">Procedimentos</h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.procedimentos.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-background mb-4 uppercase tracking-wider">Clinica</h3>
            <ul className="flex flex-col gap-2">
              {footerLinks.clinica.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-background mb-4 uppercase tracking-wider">Contato</h3>
            <ul className="flex flex-col gap-2">
              <li className="text-sm text-background/60">Av. Paulista, 1000 - Sala 501</li>
              <li className="text-sm text-background/60">Sao Paulo - SP</li>
              <li className="text-sm text-background/60">(85) 99152-9361</li>
              <li className="text-sm text-background/60">contato@drvyctor.com.br</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-background/10">
          <p className="text-xs text-background/40">
            {`\u00A9 ${new Date().getFullYear()} Dr.Vyctor Odontologia. Todos os direitos reservados. CRO-SP 12345.`}
          </p>
          <p className="text-xs text-background/40">
            Responsavel Tecnico: Dr. Vyctor - CRO-SP 12345
          </p>
        </div>
      </div>
    </footer>
  )
}
