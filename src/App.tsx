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
    title: 'Atendimento humanizado de contador',
    text: 'Você fala com quem realmente conhece a sua empresa. Sem fila e sem robô: orientação clara de contabilidade para MEI, Simples Nacional e todo tipo de negócio, no seu tempo.',
  },
  {
    title: 'Alertas contra golpes fiscais',
    text: 'Avisamos quando aparece e-mail ou WhatsApp suspeito da Receita. O escritório de contabilidade protege o seu negócio antes do problema chegar.',
  },
  {
    title: 'Cuidado com prazos e obrigações',
    text: 'MEI, Simples Nacional, DAS, Imposto de Renda, DET e obrigações fiscais do mês: a Distinta Contabilidade acompanha e lembra com antecedência.',
  },
  {
    title: 'Suporte próximo no WhatsApp',
    text: 'Dúvida no meio do dia? Manda mensagem. Contador próximo e disponível no WhatsApp, do jeito que o empresário brasileiro precisa.',
  },
]

const services = [
  {
    title: 'Contabilidade para MEI, Simples Nacional e empresas',
    text: 'Organização fiscal e contábil sem complicação para MEI, empresas do Simples Nacional e todo tipo de negócio que precisa de tranquilidade.',
  },
  {
    title: 'Departamento fiscal',
    text: 'Apuração de impostos, guias, DAS e obrigações acessórias em dia, com explicação do que está sendo pago e por quê.',
  },
  {
    title: 'Departamento pessoal',
    text: 'Admissão, folha de pagamento, férias e rescisões com atenção aos detalhes trabalhistas que evitam dor de cabeça depois.',
  },
  {
    title: 'Imposto de Renda PF e PJ',
    text: 'Declaração de Imposto de Renda de pessoa física e pessoa jurídica, com orientação para não deixar nada passar e não pagar mais do que deve.',
  },
  {
    title: 'Abertura e regularização de empresas',
    text: 'Do zero ao CNPJ regularizado: abertura de empresa, enquadramento tributário, alteração cadastral e o caminho certo desde o primeiro passo.',
  },
]

const alerts = [
  {
    label: 'Golpes',
    title: 'E-mail e WhatsApp falsos da Receita',
    text: 'Recebeu cobrança estranha ou link falso da Receita Federal? Pare e nos chame. A Distinta Contabilidade ajuda a identificar golpe antes de clicar.',
  },
  {
    label: 'Prazos',
    title: 'Prazos de MEI, IR e DET',
    text: 'Datas de DAS MEI, Imposto de Renda e DET mudam e passam despercebidas. Nós monitoramos obrigações fiscais e avisamos com tempo para você agir sem pressa.',
  },
  {
    label: 'Irregularidades',
    title: 'Situação cadastral e CNPJ em dia',
    text: 'Pendências silenciosas no CNPJ podem travar crédito e licitações. Cuidamos da regularização da empresa para ela permanecer regular.',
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
            <img
              src="/logo-mark.png"
              alt=""
              className="hero__watermark"
              width={2048}
              height={2048}
              decoding="async"
            />
            <div className="hero__glow" />
            <div className="hero__grain" />
          </div>

          <div className="shell hero__content">
            <p className="hero__eyebrow hero-animate">
              Escritório de contabilidade com atendimento em todo o Brasil
            </p>
            <h1 id="hero-title" className="hero__title hero-animate hero-animate--2">
              Contabilidade para MEI, Simples Nacional e todo tipo de negócio.
            </h1>
            <p className="hero__subtitle hero-animate hero-animate--3">
              A Distinta Contabilidade protege o seu negócio: alerta riscos fiscais,
              cuida de prazos, DAS MEI, Simples Nacional e Imposto de Renda, e orienta
              com proximidade humana. Contadora Tatiana da Costa, com atendimento em
              todo o Brasil.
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
                Contador que avisa e orienta, não só entrega guias.
              </h2>
              <p className="lede">
                MEI, empresas do Simples Nacional e todo tipo de negócio em todo o
                Brasil merecem um escritório de contabilidade que acompanha
                obrigações fiscais de perto, e não alguém que some só no fim do mês.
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
              alt="Tatiana da Costa, contadora da Distinta Contabilidade com atendimento em todo o Brasil"
              width={776}
              height={1024}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about__copy">
            <Reveal>
              <p className="eyebrow">Contadora responsável</p>
              <h2 id="sobre-title">Tatiana da Costa</h2>
              <p className="lede">
                Contadora à frente da Distinta Contabilidade. Atende MEI,
                Simples Nacional e todo tipo de negócio em todo o Brasil com
                proximidade real: explica contabilidade, alerta riscos fiscais e
                acompanha cada prazo como se fosse do próprio negócio.
              </p>
              <p className="about__note">
                O jeito diferente começa no atendimento humano, protetivo e sempre
                disponível no WhatsApp para dúvidas de Imposto de Renda, DAS e CNPJ.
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
              <p className="eyebrow">Serviços de contabilidade</p>
              <h2 id="servicos-title">
                Contabilidade completa para MEI, Simples Nacional e empresas
              </h2>
              <p className="lede">
                Do departamento fiscal à abertura de CNPJ: linguagem simples,
                acompanhamento próximo e foco em tranquilidade fiscal para qualquer
                porte de negócio.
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
              <p className="eyebrow">Confiança fiscal</p>
              <h2 id="confianca-title">Transparência que gera tranquilidade contábil</h2>
              <p className="lede">
                Relação próxima com o contador, comunicação clara e um compromisso:
                você nunca fica no escuro sobre a saúde fiscal e a regularidade do
                CNPJ da sua empresa.
              </p>
            </Reveal>

            <div className="trust">
              <Reveal className="trust__stat" delay={0}>
                <strong>Atendimento próximo</strong>
                <span>Contabilidade para MEI, Simples Nacional e empresas em todo o Brasil</span>
              </Reveal>
              <Reveal className="trust__stat" delay={80}>
                <strong>Comunicação direta</strong>
                <span>WhatsApp com a equipe, respostas humanas e sem burocracia</span>
              </Reveal>
              <Reveal className="trust__stat" delay={160}>
                <strong>Cuidado preventivo</strong>
                <span>Alertas de prazos, golpes e irregularidades no dia a dia fiscal</span>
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
                <h3>Segurança, transparência e orientação fiscal</h3>
                <p>
                  Explicamos o que fazemos e por quê. Você entende cada guia,
                  prazo, DAS e alerta para decidir com calma e confiança.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <InstagramFeed />

        <section id="alertas" className="section section--alert" aria-labelledby="alertas-title">
          <div className="shell">
            <Reveal className="section__intro">
              <p className="eyebrow">Cuidado ativo com obrigações</p>
              <h2 id="alertas-title">Quem cuida da contabilidade, avisa antes</h2>
              <p className="lede">
                A Distinta Contabilidade não só processa documentos: acompanha
                riscos, prazos fiscais e irregularidades para você empreender com
                mais sossego em qualquer lugar do Brasil.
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
              <h2 id="cta-title">Fale com a Distinta Contabilidade no WhatsApp</h2>
              <p className="lede">
                Conte um pouco da sua empresa, seja MEI, Simples Nacional ou outro
                regime. A equipe liderada pela contadora Tatiana da Costa responde e
                orienta o próximo passo, sem compromisso e sem juridiquês.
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
            <p>
              Escritório de contabilidade para MEI, Simples Nacional e todo tipo de
              negócio, com atendimento em todo o Brasil.
            </p>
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
            <h3>Onde atendemos</h3>
            <p>
              Todo o Brasil
              <br />
              Contabilidade online e próxima para MEI, Simples Nacional e empresas
              de todo o Brasil
            </p>
          </div>
        </div>
        <div className="shell site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Distinta Contabilidade. Contabilidade MEI,
            Simples Nacional, fiscal, pessoal e Imposto de Renda em todo o Brasil.
          </p>
        </div>
      </footer>

      <FloatingContacts />
    </>
  )
}
