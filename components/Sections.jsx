// Sections.jsx — main content sections following the copy
const { useState } = React;

// =====================================================
// Cenário Atual — problems with the current approach
// =====================================================
const CenarioSection = () => {
  const problemas = [
    { icon: "📡", title: "Lives gratuitas e fragmentadas", text: "Tentando se atualizar em conteúdo solto, sem método nem sequência." },
    { icon: "⚠️", title: "Medo de orientar errado", text: "Cada decisão tributária equivocada gera multa, retrabalho e perda de cliente." },
    { icon: "📉", title: "Perdendo clientes", text: "Profissionais que se posicionaram como especialistas estão capturando o seu mercado." },
    { icon: "⏱️", title: "Mais trabalho, mesmo dinheiro", text: "Volume cresce, complexidade explode, mas o honorário continua igual." },
  ];
  return (
    <section id="cenario" className="cenario">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">— O Cenário Atual —</span>
          <h2 className="h-display h2">
            Você ainda está tentando<br/>
            acompanhar a Reforma <em>por conta própria?</em>
          </h2>
          <p className="subhead">
            A legislação muda toda semana. A LC 214/2025 trouxe <strong>mais de 500 artigos</strong>.
            O Split Payment vai entrar em vigor e vai mudar o fluxo de caixa de todos os seus clientes
            — do dia para a noite.
          </p>
        </div>

        <div className="problemas-grid">
          {problemas.map((p, i) => (
            <div className="problema" key={i}>
              <div className="problema-num">0{i+1}</div>
              <div className="problema-title">{p.title}</div>
              <div className="problema-text">{p.text}</div>
            </div>
          ))}
        </div>

        <div className="cenario-quote">
          <div className="quote-mark">&ldquo;</div>
          <p>
            O problema não é falta de esforço.<br/>
            É falta de um <span className="hl">método organizado, atualizado</span> e focado
            no que <span className="hl">realmente impacta</span> o seu dia a dia.
          </p>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// Solução — a Academia
// =====================================================
const SolucaoSection = () => {
  return (
    <section id="solucao" className="solucao">
      <div className="solucao-bg" />
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">— A Solução —</span>
          <h2 className="h-display h2">
            O arsenal completo para você dominar<br/>
            o tributário atual <span className="grad-text">e a Reforma</span>
          </h2>
          <p className="subhead center">
            Mais de 180 horas de conteúdo fiscal estruturado — do Simples Nacional ao Lucro Real,
            do ICMS ao IBS/CBS — com foco total na transição 2026–2033.
          </p>
        </div>

        <div className="pillars">
          <Pillar
            tag="01 / Base"
            title="Sistema Tributário Atual"
            text="Fundamentos sólidos do Simples ao Lucro Real, ICMS, PIS/COFINS, ISS, SPED, planejamento e contencioso."
            count="14"
            countLabel="formações e cursos"
          />
          <Pillar
            tag="02 / Reforma"
            title="O Novo Sistema"
            text="IBS, CBS, Split Payment, Imposto Seletivo. Cálculo, escrituração, orientação ao cliente — atualizado conforme novas regras saem."
            count="08"
            countLabel="módulos da Reforma"
            highlight
          />
          <Pillar
            tag="03 / Setores"
            title="Análise Setorial"
            text="50+ setores analisados em detalhe. Você sabe exatamente o que muda para cada tipo de cliente — e como orientá-lo."
            count="50+"
            countLabel="setores cobertos"
          />
        </div>
      </div>
    </section>
  );
};

const Pillar = ({ tag, title, text, count, countLabel, highlight }) => (
  <div className={`pillar ${highlight ? "pillar-hl" : ""}`}>
    <div className="pillar-tag">{tag}</div>
    <div className="pillar-title">{title}</div>
    <div className="pillar-text">{text}</div>
    <div className="pillar-foot">
      <div className="pillar-count">{count}</div>
      <div className="pillar-clabel">{countLabel}</div>
    </div>
    {highlight && <div className="pillar-glow" />}
  </div>
);

// =====================================================
// Conteúdo Detalhado — what's inside
// =====================================================
const ConteudoSection = () => {
  const [tab, setTab] = useState("base");

  const conteudos = {
    base: {
      title: "Base Tributária — Sistema Atual",
      sub: "Fundamentos sólidos para atender qualquer cliente com segurança.",
      items: [
        "Start Fiscal — Fundamentos sólidos para eliminar lacunas",
        "Formação Expert em Simples Nacional",
        "Formação Expert em Lucro Presumido",
        "Formação Expert em Lucro Real",
        "Curso ICMS + Checklist de Apuração",
        "Curso PIS/COFINS",
        "Treinamento ISS",
        "Curso SPED ICMS + DEFIS",
        "Classificação Fiscal — NCM/NBS sem erros",
        "Planejamento Tributário Estratégico",
        "Auditoria de ICMS — identificação de contingências",
        "Contencioso Administrativo em ICMS",
        "Contabilidade Tributária para Infoprodutos",
        "Imersão ECD x ECF",
      ],
    },
    reforma: {
      title: "Reforma Tributária — O Novo Sistema",
      sub: "Tudo que muda no IBS, CBS e Split Payment — atualizado conforme novas regulamentações.",
      items: [
        "IBS e CBS na prática: cálculo, escrituração e obrigações acessórias",
        "Split Payment: como funciona, impacto no fluxo de caixa e orientação ao cliente",
        "Imposto Seletivo: produtos impactados e estratégias",
        "Simples Nacional na nova era: oportunidades e riscos durante a transição",
        "Lucro Presumido e Lucro Real pós-Reforma: ajustes e aproveitamento de créditos",
        "Regimes diferenciados e setores específicos: o que muda para cada tipo de cliente",
        "Período de transição 2026–2033: o que fazer em cada etapa",
        "Atualizações contínuas conforme novas regulamentações são publicadas",
      ],
    },
    negocios: {
      title: "Negócios e Posicionamento",
      sub: "Para sair da operação e cobrar pelo valor que você entrega.",
      items: [
        "Como iniciar na Consultoria Tributária",
        "Marketing Digital para Contadores — atração de clientes de alto valor",
        "Combo Contabilidade Lucrativa",
        "Acesso a gravações de workshops e lives selecionados",
      ],
    },
  };

  const c = conteudos[tab];

  return (
    <section id="conteudo" className="conteudo">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">— O Que Você Acessa —</span>
          <h2 className="h-display h2">
            Conteúdo completo da<br/>
            Academia Elite Fiscal
          </h2>
        </div>

        <div className="tabs">
          <button className={`tab ${tab==="base"?"on":""}`} onClick={()=>setTab("base")}>
            <span className="tab-num">14</span>
            <span className="tab-label">Base Tributária</span>
          </button>
          <button className={`tab ${tab==="reforma"?"on":""}`} onClick={()=>setTab("reforma")}>
            <span className="tab-num">08</span>
            <span className="tab-label">Reforma Tributária</span>
          </button>
          <button className={`tab ${tab==="negocios"?"on":""}`} onClick={()=>setTab("negocios")}>
            <span className="tab-num">04</span>
            <span className="tab-label">Negócios</span>
          </button>
        </div>

        <div className="tab-panel">
          <div className="tab-head">
            <h3 className="h-display h3">{c.title}</h3>
            <p className="tab-sub">{c.sub}</p>
          </div>
          <div className="tab-list">
            {c.items.map((it, i) => (
              <div className="tab-item" key={i}>
                <span className="check">✓</span>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// =====================================================
// 50 Setores — visual grid
// =====================================================
const SetoresSection = () => {
  const setores = [
    "Frigoríficos e Açougues","Autopeças","Farmácias e Drogarias","Bens Móveis Usados e Veículos",
    "Supermercados","E-commerce","Pet Shops","Restaurantes, Bares e Lanchonetes","Hotelaria",
    "Saúde — Consultórios e Clínicas","Odontologia","Salões de Beleza","Escolas e Instituições de Ensino",
    "Infoprodutores","Advocacia","Contabilidade","Postos de Combustível","Setor Imobiliário","Veículos Novos",
    "Produtor Rural","Indústria de Panificação","Sucos e Bebidas Não Alcoólicas","Rações e Alimentos Pet",
    "Massas e Cereais","Distribuidoras de Alimentos","Indústria de Bebidas","Carne e Frango","Hortifruti",
    "Cemitério e Funerária","Padaria e Confeitaria","Sucata e Reciclagem","Farmácias de Manipulação",
    "Clínicas Veterinárias","Energia Elétrica","Transportadoras e Logística","Clínica de Estética",
    "Revenda de Pneus","Locação de Bens Móveis","Distribuidoras de Medicamentos","Laticínios e Derivados",
    "Marketing Digital","Indústria Têxtil e Confecções","Agência de Turismo","Camarão e Pescado",
    "Atacadista de Bebidas","Provedor de Internet","Desenvolvedores de Software","Construtoras",
    "Hospitais e Clínicas Cirúrgicas","Laboratórios de Análises Clínicas","Transportadora e Logística",
  ];
  return (
    <section id="setores" className="setores">
      <div className="container">
        <div className="setores-head">
          <div>
            <span className="eyebrow">— Análise Setorial —</span>
            <h2 className="h-display h2">
              <span className="grad-text">50+ setores</span> analisados<br/>
              na Reforma Tributária
            </h2>
          </div>
          <p className="subhead">
            Aulas exclusivas analisando o impacto do <strong>IBS, CBS e Split Payment</strong> em cada
            setor da economia. Você vai saber exatamente o que muda para cada tipo de cliente —
            e como orientá-lo com segurança.
          </p>
        </div>

        <div className="setores-grid">
          {setores.map((s, i) => (
            <div className="setor" key={i} style={{animationDelay: `${i*0.012}s`}}>
              <div className="setor-num">{String(i+1).padStart(2,"0")}</div>
              <div className="setor-name">{s}</div>
            </div>
          ))}
        </div>

        <div className="setores-extras">
          <span className="setor-extras-label">+ Capítulos Extras</span>
          <span className="setor-extras-pill">Comércio Varejista em Geral</span>
          <span className="setor-extras-pill">Setor de Serviços em Geral</span>
          <span className="setor-extras-pill">Setor Industrial em Geral</span>
        </div>
      </div>
    </section>
  );
};

window.CenarioSection = CenarioSection;
window.SolucaoSection = SolucaoSection;
window.ConteudoSection = ConteudoSection;
window.SetoresSection = SetoresSection;
