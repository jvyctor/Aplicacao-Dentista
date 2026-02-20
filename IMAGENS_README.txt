# Imagens da Aplicação - Dentista

## Resumo das Imagens Criadas

### Imagens Principais (Hero & About)
- **hero-dentist.jpg** - Foto do dentista especialista (seção hero)
  - Localização: components/hero-section.tsx (linha 79)
  - Dimensões: SVG responsivo (400x500)
  - Contexto: Imagem principal com perfil profissional

- **clinic-interior.jpg** - Interior da clínica (seção about)
  - Localização: components/about-section.tsx (linha 20)
  - Dimensões: SVG responsivo (800x600)
  - Contexto: Ambiente profissional e moderno

### Imagens Antes e Depois (3 casos)
Seção: components/before-after-section.tsx

**Caso 1: Implante Dentário Completo**
- before-case-1.jpg - Paciente sem implante (triste/sem confiança)
- after-case-1.jpg - Paciente com implante (feliz/confiante)

**Caso 2: Clareamento Profissional**
- before-case-2.jpg - Dentes amarelados
- after-case-2.jpg - Dentes brancos e brilhantes

**Caso 3: Lentes de Contato Dental**
- before-case-3.jpg - Dentes irregulares
- after-case-3.jpg - Dentes perfeitos e alinhados

Todas as imagens de antes/depois:
- Dimensões: SVG responsivo (600x450)
- Formato: Ilustrativas conforme normas do CRO
- Nota: Imagens são meramente ilustrativas

### Imagens de Procedimentos (Complementares)
- **procedure-implants.jpg** - Ícone de implantes dentários
- **procedure-whitening.jpg** - Ícone de clareamento profissional
- **procedure-orthodontics.jpg** - Ícone de ortodontia
- **procedure-veneers.jpg** - Ícone de lentes de contato dental

Essas imagens complementam a seção de procedimentos com ilustrações educacionais.

## Localização
Todas as imagens estão em: `/public/images/`

## Notas Técnicas
- Todas as imagens foram criadas em SVG (escalável e responsivo)
- Compatível com Next.js Image Component
- Otimizadas para web
- Sem necessidade de ferramentas externas para substituição

## Personalizações Futuras
As imagens SVG podem ser facilmente customizadas:
- Cores e gradientes (editar valores HEX)
- Textos e labels (editar elementos <text>)
- Formas e elementos visuais (editar caminhos e geometrias)
- Dimensões (editar viewBox e atributos de largura/altura)

Para substituir por imagens reais:
1. Adicione fotos reais (PNG/JPG) na pasta `/public/images/`
2. Atualize os caminhos `src="/images/arquivo.jpg"` nos componentes
3. Mantenha os mesmos nomes de arquivo para facilitar manutenção
