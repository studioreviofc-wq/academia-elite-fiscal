// Hero.jsx — opening hero with floating platform mockup
const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="container hero-inner">
        <div className="hero-eyebrow">
          <span className="eyebrow">Reforma Tributária · 2026 — 2033</span>
        </div>

        <h1 className="h-display hero-title">
          A maior mudança tributária<br/>
          dos últimos <span className="hero-accent">50 anos</span><br/>
          já começou.
        </h1>

        <p className="subhead hero-sub">
          Quem não se preparar agora vai perder clientes para quem se preparou.
          A <strong>Academia Elite Fiscal</strong> existe para garantir que você seja
          esse contador — com método, atualização contínua e foco no que muda no seu dia a dia.
        </p>

        <div className="hero-cta">
          <a href="#investimento" className="btn btn-primary btn-lg">
            Quero garantir meu acesso agora
            <ArrowRight />
          </a>
          <div className="hero-cta-meta">
            <span className="dot-pulse" /> 12 meses · acesso imediato
          </div>
        </div>

        <PlatformMock />

        <div className="hero-stats">
          <Stat n="180+" label="horas de conteúdo fiscal" />
          <Stat n="50+" label="setores analisados na Reforma" />
          <Stat n="15" label="anos enfrentando o Fisco" />
          <Stat n="R$ 50Mi" label="auditados em ICMS" />
        </div>
      </div>
    </section>
  );
};

const Stat = ({ n, label }) => (
  <div className="stat">
    <div className="stat-n">{n}</div>
    <div className="stat-l">{label}</div>
  </div>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
);

// SVG/HTML mock of the platform — abstract dashboard showing modules
const PlatformMock = () => (
  <div className="platform-mock">
    {/* window chrome */}
    <div className="pm-chrome">
      <div className="pm-dots">
        <span /><span /><span />
      </div>
      <div className="pm-url">
        <LockIcon />
        academia.elitefiscal.com.br/aulas
      </div>
      <div className="pm-actions">
        <BellIcon />
        <div className="pm-avatar">B</div>
      </div>
    </div>

    {/* sidebar + main */}
    <div className="pm-body">
      <aside className="pm-side">
        <div className="pm-side-section">
          <div className="pm-side-label">Trilhas</div>
          <div className="pm-side-item active"><span className="pm-dot" style={{background:"var(--purple-300)"}}/>Reforma Tributária</div>
          <div className="pm-side-item"><span className="pm-dot" style={{background:"var(--cyan)"}}/>Base Tributária</div>
          <div className="pm-side-item"><span className="pm-dot" style={{background:"#fff"}}/>50 Setores</div>
          <div className="pm-side-item"><span className="pm-dot" style={{background:"#525252"}}/>Negócios</div>
        </div>
        <div className="pm-side-section">
          <div className="pm-side-label">Bônus</div>
          <div className="pm-side-item small"><PaperIcon/>Planilhas (3)</div>
          <div className="pm-side-item small"><WhatsIcon/>Grupo WhatsApp</div>
        </div>
      </aside>

      <main className="pm-main">
        <div className="pm-breadcrumb">
          <span>Reforma Tributária</span>
          <ChevronIcon/>
          <span>Módulo 02</span>
          <ChevronIcon/>
          <span className="active">IBS e CBS na prática</span>
        </div>

        <div className="pm-hero-card">
          <div className="pm-hero-tag">EM DESTAQUE</div>
          <div className="pm-hero-title">Split Payment: o impacto no fluxo de caixa do seu cliente</div>
          <div className="pm-hero-meta">
            <span><PlayIcon/> 47 min</span>
            <span><DocIcon/> Material complementar</span>
            <span className="pm-hero-new">Atualizado · 2026</span>
          </div>
          <div className="pm-progress">
            <div className="pm-progress-bar" style={{width:"34%"}}/>
          </div>
        </div>

        <div className="pm-grid">
          <ModuleCard tag="IBS" title="Cálculo, escrituração e obrigações acessórias" duration="3h 20min" lessons="8 aulas" />
          <ModuleCard tag="CBS" title="Apuração e impactos no Lucro Real" duration="2h 45min" lessons="6 aulas" />
          <ModuleCard tag="Setor 06" title="E-commerce na Reforma Tributária" duration="1h 50min" lessons="4 aulas" />
          <ModuleCard tag="Planilha" title="Cálculo do Novo Simples Nacional" duration="Material" lessons="Download" />
        </div>
      </main>
    </div>

    {/* floating notification — WhatsApp bonus tease */}
    <div className="pm-float pm-float-whats">
      <div className="pm-float-icon" style={{background:"var(--green)"}}>
        <WhatsIconWhite/>
      </div>
      <div className="pm-float-body">
        <div className="pm-float-title">Atualização IBS · Bruno Viana</div>
        <div className="pm-float-text">Nova regulamentação publicada. Veja o resumo →</div>
      </div>
    </div>

    <div className="pm-float pm-float-update">
      <div className="pm-float-icon" style={{background:"var(--purple-500)"}}>
        <SparkIcon/>
      </div>
      <div className="pm-float-body">
        <div className="pm-float-title">+ Nova aula adicionada</div>
        <div className="pm-float-text">Setor 47 — Desenvolvedores de Software</div>
      </div>
    </div>
  </div>
);

const ModuleCard = ({ tag, title, duration, lessons }) => (
  <div className="pm-mod">
    <div className="pm-mod-thumb">
      <div className="pm-mod-tag">{tag}</div>
      <PlayBigIcon/>
    </div>
    <div className="pm-mod-title">{title}</div>
    <div className="pm-mod-meta">
      <span>{duration}</span>
      <span className="pm-mod-dot">·</span>
      <span>{lessons}</span>
    </div>
  </div>
);

// Mini icons
const LockIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
);
const BellIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 004 0"/></svg>
);
const PaperIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
);
const WhatsIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21l1.65-3.8a9 9 0 113.4 3.4L3 21"/></svg>
);
const WhatsIconWhite = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="0"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1c-.2.2-.3.2-.6.1s-1.2-.4-2.3-1.4c-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5s0-.4 0-.5C10 9.1 9.4 7.7 9.2 7.2c-.2-.5-.5-.4-.6-.4h-.6c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s1 2.6 1.1 2.7c.1.2 1.9 2.9 4.7 4.1.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.2-.6-.4z M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/></svg>
);
const SparkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>
);
const ChevronIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
);
const PlayIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
);
const DocIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg>
);
const PlayBigIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="rgba(255,255,255,0.6)"/></svg>
);

window.Hero = Hero;
