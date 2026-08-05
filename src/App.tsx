import { useEffect, useState } from 'react'
import { Logo } from './components/Logo'
import { FloatingContacts, WhatsAppButton } from './components/WhatsApp'
import { Reveal } from './components/Reveal'
import { InstagramFeed } from './components/InstagramFeed'
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from './constants'

const pillars = [
  {
    title: 'Atendimento humanizado',
    text: 'Você fala com quem realmente conhece a sua empresa. Sem fila, sem robô — orientação clara, no seu tempo.',
  },
  {
    title: 'Alertas contra golpes',
    text: 'Avisamos quando aparece e-mail ou WhatsApp suspeito. Protegemos o seu negócio antes do problema chegar.',
  },
  {
    title: 'Cuidado com os prazos',
    text: 'MEI, Imposto de Renda, DET e obrigações do mês: a gente acompanha e te lembra com antecedência.',
  },
  {
    title: 'Suporte próximo no WhatsApp',
    text: 'Dúvida no meio do dia? Manda mensagem. Estamos perto — do jeito que o interior de SC sabe cuidar.',
  },
]

const services = [
  {
    title: 'Contabilidade para MEI e pequenas empresas',
    text: 'Organização fiscal sem complicação, pensada para quem está crescendo e precisa de tranquilidade.',
  },
  {
    title: 'Departamento fiscal',
    text: 'Apuração de impostos, guias e obrigações em dia — com explicação do que está sendo pago e por quê.',
  },
  {
    title: 'Departamento pessoal',
    text: 'Admissão, folha, férias e rescisões com atenção aos detalhes que evitam dor de cabeça depois.',
  },
  {
    title: 'Imposto de Renda PF e PJ',
    text: 'Declaração completa, com orientação para não deixar nada passar e não pagar mais do que deve.',
  },
  {
    title: 'Abertura e regularização',
    text: 'Do zero à empresa regularizada: CNPJ, enquadramento e o caminho certo desde o primeiro passo.',
  },
]

const alerts = [
  {
    label: 'Golpes',
    title: 'E-mail e WhatsApp falsos',
    text: 'Recebeu cobrança estranha ou link “da Receita”? Pare e nos chame. A Distinta te ajuda a identificar o que é golpe antes de clicar.',
  },
  {
    label: 'Prazos',
    title: 'MEI, IR e DET',
    text: 'Datas importantes mudam e passam despercebidas. Nós monitoramos e avisamos com tempo para você agir sem pressa.',
  },
  {
    label: 'Irregularidades',
    title: 'Situação cadastral em dia',
    text: 'Pendências silenciosas podem travar crédito e licitações. Cuidamos para sua empresa permanecer regular.',
  },
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell site-header__inner">
          <a href="#topo" className="site-header__brand">
            <Logo variant="light" />
          </a>
          <nav className="site-header__nav" aria-label="Principal">
            <a href="#diferenca">Por que Distinta</a>
            <a href="#sobre">Tatiana</a>
            <a href="#servicos">Serviços</a>
            <a href="#instagram">Instagram</a>
            <a href="#alertas">Alertas</a>
            <a href="#contato">Contato</a>
          </nav>
          <WhatsAppButton className="site-header__cta" variant="secondary">
            Falar agora
          </WhatsAppButton>
        </div>
      </header>

      <main id="conteudo">
        <section id="topo" className="hero" aria-labelledby="hero-title">
          <div className="hero__atmosphere" aria-hidden="true">
            <div className="hero__glow" />
            <div className="hero__columns">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="hero__grain" />
          </div>

          <div className="shell hero__content">
            <div className="hero__brand hero-animate">
              <Logo variant="light" className="hero__logo" />
            </div>
            <h1 id="hero-title" className="hero__title hero-animate hero-animate--2">
              O jeito diferente de cuidar da sua empresa.
            </h1>
            <p className="hero__subtitle hero-animate hero-animate--3">
              Contabilidade que protege o seu negócio: alerta riscos, cuida dos
              prazos e orienta com proximidade humana — liderada pela contadora
              Tatiana Ern, no interior de Santa Catarina.
            </p>
            <div className="hero__actions hero-animate hero-animate--4">
              <WhatsAppButton>
                Conversar no WhatsApp
              </WhatsAppButton>
              <a href="#diferenca" className="btn btn--ghost">
                Conhecer o cuidado Distinta
              </a>
            </div>
          </div>
        </section>

        <section id="diferenca" className="section section--warm" aria-labelledby="diferenca-title">
          <div className="shell">
            <Reveal className="section__intro">
              <p className="eyebrow">Por que Distinta é diferente</p>
              <h2 id="diferenca-title">
                Não entregamos só guias. Cuidamos do que importa.
              </h2>
              <p className="lede">
                Pequenas empresas, MEIs e microempreendedores merecem um contador
                que avisa e orienta — não alguém que some só no fim do mês.
              </p>
            </Reveal>

            <ul className="pillars">
              {pillars.map((item, index) => (
                <Reveal as="li" key={item.title} className="pillar" delay={index * 80}>
                  <span className="pillar__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="sobre" className="about" aria-labelledby="sobre-title">
          <div className="about__photo">
            <img
              src="/tatiana-ern.jpg"
              alt="Tatiana Ern, contadora da Distinta Contabilidade"
              width={776}
              height={1024}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__copy">
            <Reveal>
              <p className="eyebrow">Quem cuida de você</p>
              <h2 id="sobre-title">Tatiana Ern</h2>
              <p className="lede">
                Contadora à frente da Distinta Contabilidade. Atende MEIs e
                pequenas empresas do interior de Santa Catarina com proximidade
                real: explica o que importa, alerta riscos e acompanha cada prazo
                como se fosse do próprio negócio.
              </p>
              <p className="about__note">
                O jeito diferente começa no atendimento — humano, protetivo e
                sempre disponível no WhatsApp.
              </p>
              <WhatsAppButton>
                Falar com a Tatiana
              </WhatsAppButton>
            </Reveal>
          </div>
        </section>

        <section id="servicos" className="section section--ink" aria-labelledby="servicos-title">
          <div className="shell">
            <Reveal className="section__intro section__intro--light">
              <p className="eyebrow">Serviços</p>
              <h2 id="servicos-title">Tudo o que sua empresa precisa, sem enrolação</h2>
              <p className="lede">
                Do dia a dia fiscal à abertura do CNPJ: linguagem simples e
                acompanhamento de perto.
              </p>
            </Reveal>

            <div className="services">
              {services.map((item, index) => (
                <Reveal as="article" key={item.title} className="service" delay={index * 60}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="confianca" className="section section--warm" aria-labelledby="confianca-title">
          <div className="shell">
            <Reveal className="section__intro">
              <p className="eyebrow">Confiança</p>
              <h2 id="confianca-title">Transparência que gera tranquilidade</h2>
              <p className="lede">
                Relação próxima, comunicação clara e um compromisso: você nunca
                fica no escuro sobre a saúde fiscal do seu negócio.
              </p>
            </Reveal>

            <div className="trust">
              <Reveal className="trust__stat" delay={0}>
                <strong>Atendimento próximo</strong>
                <span>MEIs, micro e pequenas empresas do interior de SC</span>
              </Reveal>
              <Reveal className="trust__stat" delay={80}>
                <strong>Comunicação direta</strong>
                <span>WhatsApp com a equipe — respostas humanas, sem burocracia</span>
              </Reveal>
              <Reveal className="trust__stat" delay={160}>
                <strong>Selo de cuidado</strong>
                <span>Segurança, transparência e alertas proativos no dia a dia</span>
              </Reveal>
            </div>

            <Reveal className="trust__seal">
              <div className="seal" aria-hidden="true">
                <svg viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="40" r="38" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                  <path
                    d="M28 42l8 8 16-18"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h3>Segurança e transparência</h3>
                <p>
                  Explicamos o que fazemos e por quê. Você entende cada guia,
                  prazo e alerta — para decidir com calma e confiança.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <InstagramFeed />

        <section id="alertas" className="section section--alert" aria-labelledby="alertas-title">
          <div className="shell">
            <Reveal className="section__intro">
              <p className="eyebrow">Cuidado ativo</p>
              <h2 id="alertas-title">Quem cuida, avisa antes</h2>
              <p className="lede">
                A Distinta não só processa documentos: acompanha riscos e prazos
                para você empreender com mais sossego.
              </p>
            </Reveal>

            <div className="alerts">
              {alerts.map((item, index) => (
                <Reveal as="article" key={item.title} className="alert-item" delay={index * 90}>
                  <span className="alert-item__label">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="cta-final" aria-labelledby="cta-title">
          <div className="shell cta-final__inner">
            <Reveal>
              <p className="eyebrow eyebrow--gold">Pronto para ter tranquilidade fiscal?</p>
              <h2 id="cta-title">Fale com a Distinta no WhatsApp</h2>
              <p className="lede">
                Conte um pouco da sua empresa. A equipe liderada pela Tatiana Ern
                responde e orienta o próximo passo — sem compromisso e sem juridiquês.
              </p>
              <div className="cta-final__actions">
                <WhatsAppButton>
                  Chamar no {WHATSAPP_DISPLAY}
                </WhatsAppButton>
                <a
                  href={INSTAGRAM_URL}
                  className="btn btn--ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Seguir {INSTAGRAM_HANDLE}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer__grid">
          <div className="site-footer__brand">
            <Logo variant="light" />
            <p>O jeito diferente de cuidar da sua empresa.</p>
          </div>

          <div>
            <h3>Contato</h3>
            <ul>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Onde estamos</h3>
            <p>
              Interior de Santa Catarina, Brasil
              <br />
              Atendimento próximo a MEIs e pequenas empresas da região
            </p>
          </div>
        </div>
        <div className="shell site-footer__bottom">
          <p>© {new Date().getFullYear()} Distinta Contabilidade. Todos os direitos reservados.</p>
        </div>
      </footer>

      <FloatingContacts />
    </>
  )
}
