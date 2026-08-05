export const WHATSAPP_NUMBER = '554735255557'
export const WHATSAPP_DISPLAY = '(47) 3525-5557'
export const INSTAGRAM_HANDLE = '@distintacontabilidade'
export const INSTAGRAM_URL = 'https://www.instagram.com/distintacontabilidade/'

export function whatsappLink(message?: string) {
  const text =
    message ??
    'Olá! Vim pelo site da Distinta Contabilidade e gostaria de conversar sobre o cuidado contábil da minha empresa.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
