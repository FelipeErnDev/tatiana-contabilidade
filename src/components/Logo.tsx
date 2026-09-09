type LogoProps = {
  className?: string
  /** light = logo clara (fundos escuros); dark = logo escura (fundos claros) */
  variant?: 'light' | 'dark'
}

export function Logo({ className = '', variant = 'light' }: LogoProps) {
  const src =
    variant === 'light' ? '/logo-distinta-light.png' : '/logo-distinta-dark.png'

  return (
    <img
      src={src}
      alt="Distinta Contabilidade"
      className={`logo ${className}`}
      width={704}
      height={250}
      decoding="async"
    />
  )
}
