# Aplicacao-Dentista

Landing page profissional para clínica odontológica com foco em autoridade, conversão e agendamento via WhatsApp.

## Visão geral

Este projeto foi pensado como uma página comercial moderna para apresentar especialidades, resultados, depoimentos, estrutura da clínica e chamadas de ação para captação de pacientes.

## Preview

![Preview da landing page](./public/github-preview.png)

## Funcionalidades principais

- Hero section com proposta de valor clara
- Prova social e posicionamento profissional
- Seção de procedimentos
- Antes e depois com apoio visual
- Depoimentos de pacientes
- Informações da clínica e localização
- CTA de agendamento
- Botão flutuante para WhatsApp

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- Vercel Analytics

## Estrutura

- `app`: rotas e composição principal da página
- `components`: seções reutilizáveis da landing page
- `public/images`: imagens e ilustrações do projeto
- `lib/constants.ts`: constantes de contato e WhatsApp

## Como executar localmente

```bash
git clone https://github.com/jvyctor/Aplicacao-Dentista.git
cd Aplicacao-Dentista
npm install
npm run dev
```

## Endereço local

- Aplicação: `http://localhost:3000`

## Personalização rápida

Os principais dados de contato ficam em `lib/constants.ts`:

- número do WhatsApp
- mensagem padrão de atendimento
- link telefônico

As imagens do projeto ficam em `public/images` e podem ser trocadas sem alterar a estrutura da página.

## Deploy

Projeto pronto para deploy em plataformas compatíveis com Next.js, como:

- Vercel
- Netlify
- Render

## Objetivo do projeto

Demonstrar construção de interface orientada a conversão com foco em apresentação visual, navegação fluida e contato rápido com o negócio.
