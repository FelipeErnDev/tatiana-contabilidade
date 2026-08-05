import type { ReactNode } from 'react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappLink, WHATSAPP_DISPLAY } from '../constants'

type WhatsAppButtonProps = {
  children: ReactNode
  className?: string
  message?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function WhatsAppButton({
  children,
  className = '',
  message,
  variant = 'primary',
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      className={`btn btn--${variant} ${className}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp ${WHATSAPP_DISPLAY}`}
    >
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  )
}

export function FloatingContacts() {
  return (
    <div className="float-dock" aria-label="Contatos rápidos">
      <a
        href={INSTAGRAM_URL}
        className="social-float social-float--instagram"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir Instagram ${INSTAGRAM_HANDLE}`}
      >
        <InstagramIcon />
        <span className="social-float__label">Instagram</span>
      </a>
      <a
        href={whatsappLink()}
        className="social-float social-float--whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir WhatsApp ${WHATSAPP_DISPLAY}`}
      >
        <WhatsAppIcon />
        <span className="social-float__label">WhatsApp</span>
      </a>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 6.045L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8A3.6 3.6 0 007.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6A3.6 3.6 0 0016.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
    </svg>
  )
}
