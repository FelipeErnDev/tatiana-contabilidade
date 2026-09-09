import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../constants'

const posts = [
  {
    src: '/instagram/post-mei.jpg',
    alt: 'Post Distinta Contabilidade: contabilidade MEI em dia, prazos e obrigações fiscais',
  },
  {
    src: '/instagram/post-golpes.jpg',
    alt: 'Post Distinta Contabilidade: alerta de golpe no WhatsApp e e-mail falso da Receita',
  },
  {
    src: '/instagram/post-ir.jpg',
    alt: 'Post Distinta Contabilidade: Imposto de Renda PF e PJ sem dor de cabeça',
  },
]

export function InstagramFeed() {
  return (
    <section id="instagram" className="section section--instagram" aria-labelledby="instagram-title">
      <div className="shell">
        <div className="section__intro section__intro--center">
          <p className="eyebrow">Instagram</p>
          <h2 id="instagram-title">Siga no Instagram</h2>
          <a
            href={INSTAGRAM_URL}
            className="instagram-handle"
            target="_blank"
            rel="noopener noreferrer"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        <div className="instagram-layout">
          <div className="instagram-widget" aria-label="Prévia do Instagram Distinta Contabilidade">
            <a
              href={INSTAGRAM_URL}
              className="instagram-widget__header"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/tatiana-ern.jpg"
                alt=""
                className="instagram-widget__avatar"
                width={48}
                height={48}
              />
              <div className="instagram-widget__meta">
                <strong>distintacontabilidade</strong>
                <span>Contabilidade MEI e Simples Nacional em todo o Brasil</span>
              </div>
              <span className="instagram-widget__badge">Seguir</span>
            </a>

            <div className="instagram-grid">
              {posts.map((post) => (
                <a
                  key={post.src}
                  href={INSTAGRAM_URL}
                  className="instagram-post"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={post.alt}
                >
                  <img
                    src={post.src}
                    alt={post.alt}
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ))}
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            className="btn btn--ghost instagram-follow-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
            <span className="instagram-follow-label instagram-follow-label--full">
              Seguir {INSTAGRAM_HANDLE}
            </span>
            <span className="instagram-follow-label instagram-follow-label--short">
              Seguir
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
