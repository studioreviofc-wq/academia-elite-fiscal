// Closing.jsx — Para Quem / Não é, Professor, Pricing, Garantia, Urgência, FAQ, Final CTA
const { useState: useState2 } = React;

// Para Quem É / Não É
const ParaQuemSection = () => {
  const sim = [
    "Quer dominar a Reforma Tributária de forma prática e segura",
    "Tem medo de dar orientação errada nesse período de transição",
    "Quer se posicionar como referência antes que a maioria se atualize",
    "Trabalha com Simples, Presumido ou Real e precisa entender os impactos",
    "Quer aumentar honorários porque vai agregar mais valor",
    "Busca uma base técnica sólida, não superficial",
  ];
  const nao = [
    "Não está disposto a se atualizar durante a maior reforma da história",
    "Espera resultados mágicos sem aplicar o conhecimento",
    "Busca conteúdo superficial para “cumprir tabela”",
  ];
  return (
    <section id="para-quem" className="para-quem">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">— Para Quem É —</span>
          <h2 className="h-display h2">A Academia foi feita para você que…</h2>
        </div>
        <div className="pq-grid">
          <div className="pq-col pq-yes">
            <div className="pq-col-head"><span className="pq-icon yes">✓</span> Para você se…</div>
            {sim.map((s,i)=>(
              <div className="pq-row" key={i}><span className="check">✓</span><span>{s}</span></div>
            ))}
          </div>
          <div className="pq-col pq-no">
            <div className="pq-col-head"><span className="pq-icon no">✕</span> Não é para você se…</div>
            {nao.map((s,i)=>(
              <div className="pq-row" key={i}><span className="check check-x">✕</span><span>{s}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Professor Bruno Viana
const ProfessorSection = () => {
  return (
    <section id="professor" className="professor">
      <div className="container">
        <div className="prof-grid">
          <div className="prof-photo">
            <div className="prof-photo-frame">
              <div className="prof-placeholder">
                <div className="pp-initials">BV</div>
                <div className="pp-name">Prof. Bruno Viana</div>
              </div>
            </div>
            <div className="prof-photo-bg" />
            <div className="prof-badge">
              <div className="prof-badge-num">15</div>
              <div className="prof-badge-label">anos<br/>tributação</div>
            </div>
          </div>
          <div className="prof-copy">
            <span className="eyebrow">— Quem Vai Te Ensinar —</span>
            <h2 className="h-display h2">Prof. Bruno Viana</h2>
            <p className="subhead">
              Advogado tributarista com atuação direta em autuações da Receita Federal e contencioso
              administrativo no <strong>CONAT</strong>. Traz para a sala de aula o que vive na prática —
              não o que leu em artigos.
            </p>
            <div className="prof-creds">
              <div className="prof-cred">
                <div className="prof-cred-num">R$ 50Mi</div>
                <div className="prof-cred-text">Auditados em autos de infração de ICMS</div>
              </div>
              <div className="prof-cred">
                <div className="prof-cred-num">15+ anos</div>
                <div className="prof-cred-text">De experiência direta em tributação</div>
              </div>
              <div className="prof-cred">
                <div className="prof-cred-num">2</div>
                <div className="prof-cred-text">Empresas: Academia Elite Fiscal · NEXUS Assessoria</div>
              </div>
              <div className="prof-cred">
                <div className="prof-cred-num">∞</div>
                <div className="prof-cred-text">Casos reais — não teoria desconectada</div>
              </div>
            </div>
            <p className="prof-quote">
              <span className="grad-text">Você vai aprender com quem enfrenta o Fisco todos os dias —</span>{" "}
              não com quem só estuda para ensinar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Pricing
const PricingSection = () => {
  return (
    <section id="investimento" className="pricing">
      <div className="pricing-bg" />
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">— Investimento —</span>
          <h2 className="h-display h2">Acesso Anual à<br/>Academia Elite Fiscal</h2>
        </div>

        <div className="price-card">
          <div className="price-card-glow" />

          <div className="price-head">
            <div className="price-tag">
              <span className="dot-pulse" /> 12 meses · acesso imediato
            </div>
            <h3 className="price-product">Academia Elite Fiscal</h3>
            <div className="price-product-sub">+ Bônus Grupo WhatsApp · 3 Planilhas Exclusivas</div>
          </div>

          <div className="price-numbers">
            <div className="price-old">
              <span className="price-old-label">De</span>
              <span className="price-old-val">R$ 1.597</span>
            </div>
            <div className="price-arrow">→</div>
            <div className="price-now">
              <span className="price-now-label">Por apenas</span>
              <div className="price-now-val">
                <span className="price-currency">R$</span>
                <span className="price-amount">897</span>
                <span className="price-cents">,00</span>
              </div>
              <span className="price-now-meta">à vista no PIX ou boleto</span>
            </div>
          </div>

          <div className="price-installments">
            <div className="pi-or">ou</div>
            <div className="pi-text">
              <strong>12x de R$ 87,27</strong> no cartão de crédito
            </div>
          </div>

          <div className="price-includes">
            <div className="pi-head">O que está incluso</div>
            <div className="pi-grid">
              <div className="pi-row"><span className="check">✓</span> Acesso a todo o conteúdo por 12 meses</div>
              <div className="pi-row"><span className="check">✓</span> Aulas sobre IBS, CBS, Split Payment e transição 2026–2033</div>
              <div className="pi-row"><span className="check">✓</span> 50+ análises setoriais</div>
              <div className="pi-row"><span className="check">✓</span> Atualizações de conteúdo durante o período</div>
              <div className="pi-row"><span className="check">✓</span> Bônus: Grupo de Atualizações no WhatsApp</div>
              <div className="pi-row"><span className="check">✓</span> Bônus: 3 Planilhas prontas para usar</div>
            </div>
          </div>

          <a href="#" className="btn btn-primary btn-lg price-cta">
            Quero meu acesso por R$ 897,00
            <ArrowR/>
          </a>

          <div className="price-foot">
            <span><LockIco/> Pagamento 100% seguro</span>
            <span><ShieldIco/> Garantia de 7 dias</span>
            <span><CardIco/> PIX · Boleto · Cartão</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const ArrowR = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
);
const LockIco = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
);
const ShieldIco = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const CardIco = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
);

// Garantia
const GarantiaSection = () => (
  <section id="garantia" className="garantia">
    <div className="container">
      <div className="garantia-card">
        <div className="garantia-seal">
          <div className="seal-ring"><span>GARANTIA · 7 DIAS · GARANTIA · 7 DIAS · </span></div>
          <div className="seal-num">7</div>
          <div className="seal-sub">DIAS</div>
        </div>
        <div className="garantia-copy">
          <span className="eyebrow">— Risco Zero —</span>
          <h2 className="h-display h3">Acesse, teste e decida</h2>
          <p className="subhead">
            Acesse todo o conteúdo, assista às aulas, explore os materiais. Se sentir que não é
            o investimento certo, basta enviar um e-mail e <strong>devolvemos 100%</strong> — sem
            burocracia, sem perguntas.
          </p>
          <div className="garantia-tag">O risco é todo nosso. A decisão é toda sua.</div>
        </div>
      </div>
    </div>
  </section>
);

// Urgência — timeline
const UrgenciaSection = () => {
  const events = [
    { year: "2026", title: "Split Payment começa", text: "Operação inicia no segundo semestre. Fluxo de caixa de todo cliente B2B muda." },
    { year: "2027", title: "IBS / CBS gradual", text: "Alíquotas de teste em paralelo aos tributos atuais. Primeira virada de chave." },
    { year: "2029-2032", title: "Transição acelerada", text: "Tributos antigos saem progressivamente. Reclassificação NCM/NBS em massa." },
    { year: "2033", title: "Sistema 100% novo", text: "ICMS, ISS, PIS e COFINS extintos. Quem não dominou, vai ficar para trás." },
  ];
  return (
    <section id="urgencia" className="urgencia">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">— Atenção —</span>
          <h2 className="h-display h2">A Reforma <em>não vai esperar</em><br/>você se decidir</h2>
          <p className="subhead center">
            Cada semana que passa sem se atualizar é uma semana em que outro profissional
            está se posicionando no mercado que <strong>deveria ser seu</strong>.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-track" />
          {events.map((e,i)=>(
            <div className="tl-event" key={i}>
              <div className="tl-dot" />
              <div className="tl-year">{e.year}</div>
              <div className="tl-title">{e.title}</div>
              <div className="tl-text">{e.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ
const FaqSection = () => {
  const items = [
    { q: "O acesso é por quanto tempo?", a: "12 meses a partir da data da compra, com acesso a todo o conteúdo e atualizações publicadas durante o período." },
    { q: "Preciso ter experiência prévia?", a: "Não. A Academia tem conteúdo desde o nível iniciante (Start Fiscal) até especializações avançadas. Você entra no ponto certo para o seu nível." },
    { q: "O conteúdo sobre Reforma Tributária está atualizado?", a: "Sim. O conteúdo é atualizado conforme novas regulamentações são publicadas. Você também recebe alertas no grupo de WhatsApp sempre que houver novidades relevantes." },
    { q: "Posso parcelar?", a: "Sim, em até 12x no cartão de crédito. Ou R$ 897,00 à vista no PIX ou boleto." },
    { q: "E se eu não ficar satisfeito?", a: "Você tem 7 dias de garantia incondicional. Solicita o reembolso por e-mail e devolvemos 100% — sem burocracia." },
    { q: "Tenho acesso imediato após a compra?", a: "Sim. O acesso à plataforma é liberado imediatamente após a confirmação do pagamento." },
  ];
  const [open, setOpen] = useState2(0);
  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">— Perguntas Frequentes —</span>
          <h2 className="h-display h2">Tirando suas dúvidas</h2>
        </div>
        <div className="faq-list">
          {items.map((it,i)=>(
            <div className={`faq-item ${open===i?"open":""}`} key={i} onClick={()=>setOpen(open===i?-1:i)}>
              <div className="faq-q">
                <span>{it.q}</span>
                <span className="faq-toggle">{open===i?"−":"+"}</span>
              </div>
              {open===i && <div className="faq-a">{it.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final CTA
const FinalCtaSection = () => (
  <section id="final-cta" className="final-cta">
    <div className="final-cta-bg" />
    <div className="container">
      <div className="final-cta-inner">
        <span className="eyebrow">— Decisão —</span>
        <h2 className="h-display final-cta-h">
          A Reforma Tributária é inevitável.<br/>
          A sua <span className="grad-text">preparação</span> é uma escolha.
        </h2>
        <p className="subhead center">
          Você pode entrar em 2026 como o contador que <strong>domina a Reforma</strong> —
          ou como mais um tentando apagar incêndio enquanto os clientes procuram quem já entende.
        </p>
        <a href="#investimento" className="btn btn-primary btn-lg final-cta-btn">
          Quero ser o contador que domina a Reforma — R$ 897,00
          <ArrowR/>
        </a>
        <div className="final-cta-meta">
          <span><LockIco/> Pagamento seguro</span>
          <span>·</span>
          <span><ShieldIco/> 7 dias de garantia</span>
          <span>·</span>
          <span>Acesso imediato</span>
        </div>
      </div>
    </div>
    <footer className="footer">
      <div className="container">
        <div className="footer-row">
          <div className="footer-brand">
            <div className="footer-logo">AEF</div>
            <div>
              <div className="footer-title">Academia Elite Fiscal</div>
              <div className="footer-sub">Prof. Bruno Viana · Todos os direitos reservados</div>
            </div>
          </div>
          <div className="footer-meta">© 2026 · NEXUS Assessoria e Consultoria</div>
        </div>
      </div>
    </footer>
  </section>
);

window.ParaQuemSection = ParaQuemSection;
window.ProfessorSection = ProfessorSection;
window.PricingSection = PricingSection;
window.GarantiaSection = GarantiaSection;
window.UrgenciaSection = UrgenciaSection;
window.FaqSection = FaqSection;
window.FinalCtaSection = FinalCtaSection;
