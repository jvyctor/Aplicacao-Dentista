# Guia de Constantes Compartilhadas

## Localização
O arquivo de constantes está em: `lib/constants.ts`

## Como Usar

### Importar Constantes Básicas
```typescript
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/constants"
```

### Exemplos de Uso

#### 1. Número do WhatsApp (puro)
```typescript
const number = WHATSAPP_NUMBER // "5585991529361"
```

#### 2. Mensagem Padrão (já encodificada)
```typescript
const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`
```

#### 3. Link Telefônico
```typescript
import { PHONE_LINK } from "@/lib/constants"
const tel = `tel:${PHONE_LINK}` // Ou usar diretamente em <a href={PHONE_LINK}>
```

#### 4. Mensagens Customizadas
```typescript
import { WHATSAPP_NUMBER, createWhatsAppMessage } from "@/lib/constants"

const customMessage = createWhatsAppMessage(`Olá! Tenho interesse em ${procedure}`)
const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${customMessage}`
```

## Constantes Disponíveis

| Constante | Valor | Tipo | Uso |
|-----------|-------|------|-----|
| `WHATSAPP_NUMBER` | `5585991529361` | string | Número do WhatsApp |
| `WHATSAPP_MESSAGE` | Mensagem encodificada | string | Mensagem padrão de agendamento |
| `PHONE_LINK` | `+5585991529361` | string | Link para chamada telefônica |
| `createWhatsAppMessage()` | Função | function | Criar mensagens customizadas |

## Componentes que Usam Essas Constantes

- ✅ `components/navbar.tsx`
- ✅ `components/hero-section.tsx`
- ✅ `components/cta-section.tsx`
- ✅ `components/procedures-section.tsx`
- ✅ `components/whatsapp-float.tsx`

## Para Alterar o Número

Se precisar mudar o número no futuro, basta alterar em um único lugar:

1. Abra `lib/constants.ts`
2. Mude o valor de `WHATSAPP_NUMBER`
3. Salve o arquivo
4. Todas as referências serão atualizadas automaticamente! ✨

Não precisa mais procurar e editar o número em múltiplos arquivos.
