type LogoProps = {
  className?: string
  variant?: 'light' | 'dark'
}

export function Logo({ className = '', variant = 'light' }: LogoProps) {
  const ink = variant === 'light' ? '#F5EDE0' : '#1A120B'
  const gold = '#C4A574'

  return (
    <div className={`logo ${className}`} aria-label="Distinta Contabilidade">
      <svg
        className="logo__mark"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 44V18.5L18 11v33H8zm15 0V24.5L33 17v27H23zm15 0V14.5L48 7v37H38z"
          fill={gold}
        />
        <path
          d="M6 46.5h44"
          stroke={gold}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="logo__text">
        <span className="logo__name" style={{ color: ink }}>
          Distinta
        </span>
        <span className="logo__tag" style={{ color: gold }}>
          Contabilidade
        </span>
      </div>
    </div>
  )
}
