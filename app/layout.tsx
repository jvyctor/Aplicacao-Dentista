import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const viewport: Viewport = {
  themeColor: '#0d9488',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: 'Dr.Vyctor Odontologia | Implantes Dentarios com Tecnologia e Seguranca',
  description: 'Clinica odontologica especializada em implantes dentarios, clareamento, ortodontia e lentes de contato dental. Mais de 12 anos de experiencia. Agende sua avaliacao pelo WhatsApp.',
  keywords: ['dentista', 'implante dentario', 'clareamento dental', 'ortodontia', 'lentes de contato dental', 'odontologia', 'implantodontia'],
  authors: [{ name: 'Dr.Vyctor Odontologia' }],
  openGraph: {
    title: 'Dr.Vyctor | Implantes Dentarios com Tecnologia e Seguranca',
    description: 'Especialista em Implantodontia com mais de 12 anos de experiencia. Agende sua avaliacao.',
    type: 'website',
    locale: 'pt_BR',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              "name": "Dr.Vyctor Odontologia",
              "description": "Clinica odontologica especializada em implantes dentarios, clareamento, ortodontia e lentes de contato dental.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Av. Paulista, 1000 - Sala 501",
                "addressLocality": "Sao Paulo",
                "addressRegion": "SP",
                "postalCode": "01310-100",
                "addressCountry": "BR"
              },
              "telephone": "+5585991529361",
              "openingHours": ["Mo-Fr 08:00-18:00", "Sa 08:00-12:00"],
              "priceRange": "$$",
              "image": "/images/hero-dentist.jpg"
            })
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
