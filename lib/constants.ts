// Constantes compartilhadas da aplicação
export const WHATSAPP_NUMBER = "5585991529361"
export const WHATSAPP_MESSAGE = encodeURIComponent("Ola! Gostaria de agendar uma avaliacao.")

// Para usar em links telefônicos
export const PHONE_LINK = `+${WHATSAPP_NUMBER}`

// Função para criar mensagens customizadas
export const createWhatsAppMessage = (text: string) => encodeURIComponent(text)
