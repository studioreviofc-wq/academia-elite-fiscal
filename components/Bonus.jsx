// Bonus.jsx — WhatsApp group + 3 spreadsheets visuals
const BonusWhatsApp = () => {
  return (
    <section id="bonus-whats" className="bonus-whats">
      <div className="container">
        <div className="bonus-whats-grid">
          <div className="bonus-whats-copy">
            <span className="eyebrow">— Bônus Exclusivo —</span>
            <h2 className="h-display h2">
              Grupo de Atualizações<br/>
              <span className="grad-text-green">no WhatsApp</span>
            </h2>
            <p className="subhead">
              Em primeira mão, você recebe atualizações sobre a Reforma Tributária à medida
              que novas regulamentações são publicadas — direto no seu celular.
            </p>

            <ul className="whats-list">
              <li><span className="whats-bullet">⚡</span> Alertas sobre IBS, CBS e Split Payment</li>
              <li><span className="whats-bullet">⚙️</span> Orientações práticas para aplicar no escritório</li>
              <li><span className="whats-bullet">📚</span> Avisos de novas aulas e materiais</li>
              <li><span className="whats-bullet">👥</span> Comunidade de contadores na mesma jornada</li>
            </ul>
          </div>

          <PhoneMock />
        </div>
      </div>
    </section>
  );
};

const PhoneMock = () => (
  <div className="phone-wrap">
    <div className="phone-glow" />
    <div className="phone">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="phone-status">
          <span className="ps-time">9:41</span>
          <div className="ps-icons">
            <span className="ps-bars" />
            <span className="ps-wifi">📶</span>
            <span className="ps-battery">100</span>
          </div>
        </div>

        <div className="whats-header">
          <div className="whats-back">‹</div>
          <div className="whats-avatar">
            <div className="whats-avatar-ring" />
            <span>AEF</span>
          </div>
          <div className="whats-meta">
            <div className="whats-name">Academia Elite Fiscal</div>
            <div className="whats-sub">
              <span className="whats-online" />
              892 membros · online
            </div>
          </div>
          <div className="whats-call">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
          </div>
        </div>

        <div className="whats-chat">
          <div className="whats-date">HOJE</div>

          <Msg sender="Bruno Viana" color="#a594fd" pin>
            <div className="msg-pin">📌 Atualização IBS — LC 214/2025</div>
            Saiu nova regulamentação esta manhã sobre <b>aproveitamento de créditos</b> no
            período de transição. Resumo prático em 4 pontos:
          </Msg>

          <Msg sender="Bruno Viana" color="#a594fd">
            <b>1.</b> Empresas do Lucro Real podem creditar 100% dos insumos a partir de 2026<br/>
            <b>2.</b> Regras transitórias para Simples Nacional foram <span style={{color:"#fbbf24"}}>flexibilizadas</span><br/>
            <b>3.</b> Split Payment fica obrigatório para B2B em Q3/2026<br/>
            <b>4.</b> Imposto Seletivo: novos produtos na lista
          </Msg>

          <Msg sender="Carolina M." color="#22c55e" mine>
            Bruno, isso afeta o cliente que tem distribuidora de bebidas?
          </Msg>

          <Msg sender="Bruno Viana" color="#a594fd">
            Sim — o setor 26 (Indústria de Bebidas) vai ter ajuste no IS. Aula nova
            sendo gravada agora. Te aviso assim que subir.
          </Msg>

          <div className="whats-typing">
            <div className="typing-dots"><span/><span/><span/></div>
            <span className="typing-name">Bruno está digitando…</span>
          </div>
        </div>

        <div className="whats-input">
          <span className="whats-emoji">😊</span>
          <span className="whats-placeholder">Mensagem</span>
          <span className="whats-mic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"/></svg>
          </span>
        </div>
      </div>
    </div>

    <div className="phone-float-1">
      <div className="pf-icon">🔔</div>
      <div>
        <div className="pf-title">Nova mensagem</div>
        <div className="pf-text">Bruno Viana enviou um áudio</div>
      </div>
    </div>
  </div>
);

const Msg = ({ children, sender, color, mine, pin }) => (
  <div className={`msg ${mine ? "mine" : ""} ${pin ? "pin" : ""}`}>
    <div className="msg-bubble">
      {!mine && <div className="msg-sender" style={{color}}>{sender}</div>}
      <div className="msg-body">{children}</div>
      <div className="msg-time">10:42 {!mine ? "" : "✓✓"}</div>
    </div>
  </div>
);

// =====================================================
// 3 Planilhas — Spreadsheets bonus
// =====================================================
const BonusPlanilhas = () => {
  return (
    <section id="bonus-planilhas" className="bonus-planilhas">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">— Bônus · Planilhas Exclusivas —</span>
          <h2 className="h-display h2">
            3 planilhas prontas para usar<br/>
            com seus <span className="grad-text">clientes</span>
          </h2>
          <p className="subhead center">
            Ferramentas práticas para aplicar o conhecimento da Academia no dia a dia do
            escritório — sem precisar montar do zero.
          </p>
        </div>

        <div className="planilhas-grid">
          <PlanilhaCardSimples />
          <PlanilhaCardComparativo />
          <PlanilhaCardPrecificacao />
        </div>
      </div>
    </section>
  );
};

const PlanilhaTab = ({ name, active }) => (
  <div className={`pl-tab ${active ? "on" : ""}`}>{name}</div>
);

const PlanilhaCardSimples = () => (
  <div className="planilha-card">
    <div className="planilha-mock">
      <div className="pl-toolbar">
        <div className="pl-dots"><span/><span/><span/></div>
        <div className="pl-title">simples-nacional-reforma.xlsx</div>
      </div>
      <div className="pl-tabs">
        <PlanilhaTab name="Resumo" active />
        <PlanilhaTab name="Faturamento" />
        <PlanilhaTab name="IBS/CBS" />
      </div>
      <div className="pl-sheet">
        <div className="pl-row pl-head">
          <div>Anexo</div><div>Hoje</div><div>+ IBS/CBS</div><div>Δ</div>
        </div>
        <div className="pl-row"><div>Anexo I</div><div>R$ 4.200</div><div>R$ 4.890</div><div className="pl-up">+16%</div></div>
        <div className="pl-row"><div>Anexo II</div><div>R$ 6.150</div><div>R$ 6.300</div><div className="pl-up">+2%</div></div>
        <div className="pl-row"><div>Anexo III</div><div>R$ 3.870</div><div>R$ 3.520</div><div className="pl-down">−9%</div></div>
        <div className="pl-row pl-total"><div>Total</div><div>R$ 14.220</div><div>R$ 14.710</div><div className="pl-up">+3,4%</div></div>
        <div className="pl-chart">
          <div className="pl-bar" style={{height:"40%"}}><span/></div>
          <div className="pl-bar" style={{height:"55%"}}><span/></div>
          <div className="pl-bar" style={{height:"30%"}}><span/></div>
          <div className="pl-bar" style={{height:"70%"}}><span/></div>
          <div className="pl-bar" style={{height:"45%"}}><span/></div>
          <div className="pl-bar" style={{height:"85%"}}><span style={{background:"var(--purple-300)"}}/></div>
        </div>
      </div>
    </div>
    <div className="planilha-info">
      <div className="planilha-num">Planilha 01</div>
      <div className="planilha-title">Cálculo do Novo Simples Nacional</div>
      <div className="planilha-text">
        Simule a tributação dos clientes do Simples com a entrada do IBS e CBS.
        Calcule, compare e oriente com números na mão — não com achismo.
      </div>
    </div>
  </div>
);

const PlanilhaCardComparativo = () => (
  <div className="planilha-card">
    <div className="planilha-mock">
      <div className="pl-toolbar">
        <div className="pl-dots"><span/><span/><span/></div>
        <div className="pl-title">presumido-vs-real.xlsx</div>
      </div>
      <div className="pl-compare">
        <div className="pl-side">
          <div className="pl-side-label">Lucro Presumido</div>
          <div className="pl-side-num">R$ 287.450</div>
          <div className="pl-side-bar">
            <div className="pl-side-fill" style={{width:"100%", background:"var(--cyan)"}}/>
          </div>
          <div className="pl-side-meta">Carga: 12,8%</div>
        </div>
        <div className="pl-vs">VS</div>
        <div className="pl-side highlighted">
          <div className="pl-side-label">Lucro Real</div>
          <div className="pl-side-num">R$ 218.920</div>
          <div className="pl-side-bar">
            <div className="pl-side-fill" style={{width:"76%", background:"var(--purple-300)"}}/>
          </div>
          <div className="pl-side-meta">Carga: 9,7% · economia R$ 68.530</div>
          <div className="pl-side-tag">RECOMENDADO</div>
        </div>
      </div>
      <div className="pl-input-row">
        <div className="pl-input"><span>Faturamento</span><b>R$ 2.245.000</b></div>
        <div className="pl-input"><span>Despesas</span><b>R$ 980.000</b></div>
        <div className="pl-input"><span>CMV</span><b>R$ 1.120.000</b></div>
      </div>
    </div>
    <div className="planilha-info">
      <div className="planilha-num">Planilha 02</div>
      <div className="planilha-title">Comparativo Lucro Presumido x Real</div>
      <div className="planilha-text">
        Insira o faturamento, as despesas e a planilha mostra qual regime gera menor carga
        — argumento irrefutável na hora de precificar consultoria.
      </div>
    </div>
  </div>
);

const PlanilhaCardPrecificacao = () => (
  <div className="planilha-card">
    <div className="planilha-mock">
      <div className="pl-toolbar">
        <div className="pl-dots"><span/><span/><span/></div>
        <div className="pl-title">precificacao-pos-reforma.xlsx</div>
      </div>
      <div className="pl-pricing">
        <div className="pl-pricing-head">
          <span>Serviço</span>
          <span>Antes</span>
          <span>Pós-Reforma</span>
        </div>
        <PriceRow s="Apuração mensal" before="R$ 850" after="R$ 1.290" />
        <PriceRow s="Consultoria IBS/CBS" before="—" after="R$ 1.800" highlight />
        <PriceRow s="Apuração + Split Payment" before="R$ 1.150" after="R$ 1.680" />
        <PriceRow s="Reclassificação NCM/NBS" before="—" after="R$ 950" highlight />
        <PriceRow s="Auditoria de créditos" before="R$ 2.400" after="R$ 3.200" />

        <div className="pl-pricing-foot">
          <div>
            <div className="pl-foot-label">Reajuste médio sugerido</div>
            <div className="pl-foot-val">+38%</div>
          </div>
          <div className="pl-foot-icon">📈</div>
        </div>
      </div>
    </div>
    <div className="planilha-info">
      <div className="planilha-num">Planilha 03</div>
      <div className="planilha-title">Nova Precificação pós-Reforma</div>
      <div className="planilha-text">
        Recalcule preços considerando o novo cenário do IBS/CBS — e apresente isso de forma
        estruturada para o cliente.
      </div>
    </div>
  </div>
);

const PriceRow = ({ s, before, after, highlight }) => (
  <div className={`pl-price-row ${highlight ? "new" : ""}`}>
    <span>{s}</span>
    <span className="before">{before}</span>
    <span className="after">{after}</span>
  </div>
);

window.BonusWhatsApp = BonusWhatsApp;
window.BonusPlanilhas = BonusPlanilhas;
