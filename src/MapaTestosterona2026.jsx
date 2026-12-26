import React, { useState, useMemo, useCallback } from 'react';

// ============================================================================
// 1. CONFIGURAÇÃO CENTRALIZADA DOS 4 NOVOS ÍCONES E LINKS (VERCEL)
// Basta salvar os arquivos reais em `public/assets/` no projeto Vercel.
// ============================================================================

const BRAND_ASSETS = {
  googlePlay: '/assets/google_play_badge.png',   // Ícone 1 — Selo Google Play
  appIcon: '/assets/icone_app.webp',             // Ícone 2 — Controle de Injetáveis
  instagram: '/assets/instagram_icon.jpg',       // Ícone 3 — Instagram
  codeVibeLogo: '/assets/logo.webp',             // Ícone 4 — CodeVibe Studio
};

const APP_LINKS = {
  playStore:
    'https://play.google.com/store/apps/details?id=br.com.codevibestudio.injetaveis',
  studio: 'https://codevibestudio.vercel.app/',
  instagram: 'https://www.instagram.com/codevibestudio',
};

// ============================================================================
// 2. DADOS CIENTÍFICOS EXATOS (EDIÇÃO 2026)
// ============================================================================

const DATA_CONFIG = {
  title: 'Mapa da Testosterona',
  subtitle: 'Evidência vs. Mito • Edição 2026',
  // Fator solicitado: 1 nmol/L ≈ 28,842 ng/dL
  ngDlPerNmolL: 28.842,
  disclaimer:
    'Conteúdo educativo e científico; uso de andrógenos somente com prescrição e acompanhamento médico.',
};

const BHASIN_2001 = [
  {
    dose: 25,
    n: 12,
    tNgDl: 253,
    ffm: null,
    avgPer100: null,
    marginalPer100: null,
    note: 'Sem mudança estatisticamente significativa na massa livre de gordura (FFM).',
  },
  {
    dose: 50,
    n: 8,
    tNgDl: 306,
    ffm: null,
    avgPer100: null,
    marginalPer100: null,
    note: 'Sem mudança estatisticamente significativa na massa livre de gordura (FFM).',
  },
  {
    dose: 125,
    n: 11,
    tNgDl: 542,
    ffm: 3.4,
    avgPer100: 2.72,
    marginalPer100: null,
    note: 'Aproximadamente fisiológico após supressão por GnRH; explica retorno médio elevado por 100 mg.',
  },
  {
    dose: 300,
    n: 10,
    tNgDl: 1345,
    ffm: 5.2,
    avgPer100: 1.73,
    marginalPer100: 1.03,
    note: 'Faixa suprafisiológica; queda de HDL e SHBG, aumento de hemoglobina e IGF-I.',
  },
  {
    dose: 600,
    n: 13,
    tNgDl: 2370,
    ffm: 7.9,
    avgPer100: 1.32,
    marginalPer100: 0.9,
    note: 'Maior ganho absoluto (+7,9 kg FFM), mas com retornos marginais decrescentes por 100 mg extras.',
  },
];

const RETENTION_2026 = [
  { label: 'Peso total', endCycle: 4.9, postCycle: 1.6 },
  { label: 'Massa livre de gordura (FFM)', endCycle: 4.4, postCycle: 1.2 },
];

const BJU_2026 = {
  normozoospermia: [
    { label: 'Clomifeno + hCG', value: 87.5, color: '#10b981' },
    { label: 'Clomifeno (CC)', value: 69.2, color: '#3b82f6' },
    { label: 'Sem tratamento', value: 58.6, color: '#64748b' },
  ],
  volumeGain: [
    { label: 'Clomifeno + hCG', value: 70.8, color: '#10b981' },
    { label: 'Sem tratamento', value: 6.9, color: '#64748b' },
  ],
};

const CONTEXT_STUDIES = [
  {
    title: 'Bhasin et al., 2005',
    meta: '60–75 anos • 20 sem • Sem treino',
    desc: 'Ganhos dose-dependentes comparáveis aos de jovens, porém com mais eventos adversos (hematócrito alto, edema e questões prostáticas).',
  },
  {
    title: 'Bhasin et al., 1996',
    meta: '19–40 anos • 10 sem • 600 mg/sem',
    desc: 'Aproximados: ~2 kg só treino, ~3 kg só 600 mg/sem e ~6 kg combinando ambos.',
  },
  {
    title: 'Finkelstein et al., 2013',
    meta: '20–50 anos • 16 sem • Papel do estradiol',
    desc: 'Mostrou que massa magra segue principalmente a testosterona, enquanto gordura e parte da função sexual dependem fortemente do estradiol.',
  },
  {
    title: 'Chasland et al., 2021',
    meta: '50–70 anos • 12 sem • Gel fisiológico + treino',
    desc: 'Efeito combinado em homens mais velhos dentro da faixa fisiológica de testosterona.',
  },
];

const SOCIAL_AUDITS = [
  {
    id: 'tiktok2024',
    title: 'TikTok (J Sex Med / SMSNA, out. 2024)',
    subtitle: 'Cheng, Huang & Hwang — 562 triados → 50 vídeos (>15M views, 35k shares)',
    bars: [
      { label: 'Empresas vendendo suplementos (36 vídeos)', value: 72, color: '#f43f5e' },
      { label: 'Criadores médicos (apenas 1 de 22)', value: 4.5, display: '1/22', color: '#10b981' },
      { label: 'Mencionaram fertilidade futura', value: 0, display: '0%', color: '#3b82f6' },
    ],
  },
  {
    id: 'jama2025',
    title: 'Instagram & TikTok (JAMA Netw Open, fev. 2025)',
    subtitle: 'Nickel et al. — 982 posts (+ alerta em fev. 2026)',
    bars: [
      { label: 'Destacavam benefícios', value: 87, color: '#f43f5e' },
      { label: 'Interesse financeiro direto', value: 68, color: '#f59e0b' },
      { label: 'Relatos pessoais', value: 34, color: '#64748b' },
      { label: 'Mencionavam danos/riscos', value: 15, color: '#3b82f6' },
      { label: 'Alerta de sobrediagnóstico', value: 6, color: '#10b981' },
      { label: 'Citavam evidência científica', value: 6, color: '#10b981' },
    ],
  },
];

const GLOSSARY_ITEMS = [
  {
    term: 'TRT Clínica',
    desc: 'Terapia de reposição fisiológica para hipogonadismo comprovado (sintomas + 2 coletas em jejum 7h–10h). Alvo típico: 450–600 ng/dL.',
  },
  {
    term: 'TRT+',
    desc: 'Termo popular sem reconhecimento médico. Níveis contínuos >916 ng/dL ou adição de 2º composto já atuam farmacologicamente como ciclo leve.',
  },
  {
    term: 'Ciclo',
    desc: 'Uso suprafisiológico de andrógenos. No Brasil, a Resolução CFM nº 2.333/2023 proíbe prescrição para fins estéticos ou esportivos.',
  },
  {
    term: 'Blast & Cruise',
    desc: 'Alternância contínua entre doses altas (“blast”) e baixas (“cruise”), mantendo o eixo HPT suprimido o tempo todo.',
  },
  {
    term: 'TPC',
    desc: 'Terapia Pós-Ciclo (SERMs e/ou hCG). Nenhuma diretriz formal recomenda um protocolo único por falta de ensaios randomizados (ECRs).',
  },
  {
    term: 'Massa Livre de Gordura',
    desc: 'FFM (Fat-Free Mass): inclui músculo esquelético, água corporal e demais tecidos magros — não é exclusivamente fibra muscular seca.',
  },
  {
    term: 'Eixo HPT',
    desc: 'Eixo hipotálamo-hipófise-testículo. Testosterona exógena suprime LH e FSH, podendo reduzir produção endógena e fertilidade.',
  },
  {
    term: 'Hematócrito / Policitemia',
    desc: 'Proporção de glóbulos vermelhos. Diretrizes apontam atenção/intervenção geralmente ≥54% (e alerta em 50% em algumas práticas).',
  },
  {
    term: 'Fórmula de Vermeulen',
    desc: 'Calcula a testosterona livre a partir de testosterona total, SHBG e albumina. Na zona cinzenta (264–350 ng/dL), o corte usado é 6,5 ng/dL.',
  },
];

const REFERENCES_LIST = [
  'Bhasin S et al. Testosterone dose-response relationships in healthy young men. Am J Physiol Endocrinol Metab. 2001;281(6):E1172-81.',
  'Bhasin S et al. Older men are as responsive as young men to the anabolic effects of graded doses of testosterone. J Clin Endocrinol Metab. 2005.',
  'Bhasin S et al. The effects of supraphysiologic doses of testosterone on muscle size and strength in normal men. N Engl J Med. 1996.',
  'Finkelstein JS et al. Gonadal steroids and body composition, strength, and sexual function in men. N Engl J Med. 2013.',
  'Chasland LC et al. Testosterone and exercise training in older men. Med Sci Sports Exerc. 2021.',
  'Lincoff AM et al. Cardiovascular safety of testosterone-replacement therapy (TRAVERSE). N Engl J Med. 2023.',
  'Posicionamento Conjunto Brasileiro SBEM, SBU e ABEMSS. Int Braz J Urol. 2026;52(3):e20250610.',
  'Conselho Federal de Medicina (CFM). Resolução nº 2.333/2023.',
  'Endocrine Society (comunicado jul. 2026) e American Urological Association (AUA).',
  'Verdegaal T, Bond P, Smit DL et al. Retenção pós-ciclo. J Clin Endocrinol Metab. 2026.',
  'Verdegaal T et al. Redução de danos em atletas amadores. Eur J Endocrinol. 2026.',
  'Smit DL et al. HAARLEM / Recuperação do eixo. Endocrine Connections. Set. 2026.',
  'Grant P et al. Society for Endocrinology UK. Endocrine Connections. Set. 2026.',
  'Coorte retrospectiva de recuperação pós-uso (normozoospermia e volume testicular). BJU Int. Out. 2025 / Jan. 2026.',
  'Cheng, Huang & Hwang. TikTok & TRT. J Sex Med / SMSNA. Out. 2024.',
  'Nickel B et al. Instagram & TikTok. JAMA Network Open. Fev. 2025 (+ alerta fev. 2026).',
  'Estudo netnográfico Instagram Brasil. IJPHM. Jan. 2026.',
  'Piatkowski T et al. Global Drug Survey 2024. Nov. 2025.',
];

// ============================================================================
// UTILITÁRIOS DE FORMATAÇÃO PT-BR
// ============================================================================

const fmtInt = (val) => Math.round(val).toLocaleString('pt-BR');
const fmtDec = (val, digits = 2) =>
  Number(val).toLocaleString('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const formatT = (ngDl, unit, withUnit = true) => {
  if (unit === 'nmolL') {
    const converted = ngDl / DATA_CONFIG.ngDlPerNmolL;
    const str = fmtDec(converted, 1);
    return withUnit ? `${str} nmol/L` : str;
  }
  const str = fmtInt(ngDl);
  return withUnit ? `${str} ng/dL` : str;
};

// ============================================================================
// COMPONENTE REUTILIZÁVEL AssetIcon (com fallback SVG fiel às 4 imagens)
// ============================================================================

function AssetIcon({ src, alt, fallbackType, className = '' }) {
  const [hasError, setHasError] = useState(false);

  if (!hasError && src) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setHasError(true)}
      />
    );
  }

  // 1. GooglePlayBadge — fundo branco, borda preta fina, triângulo colorido + texto "Google Play"
  if (fallbackType === 'googlePlay') {
    return (
      <svg
        viewBox="0 0 320 100"
        className={className}
        role="img"
        aria-label={alt}
      >
        <rect
          x="3"
          y="3"
          width="314"
          height="94"
          rx="18"
          fill="#FFFFFF"
          stroke="#000000"
          strokeWidth="3"
        />
        {/* Triângulo Google Play */}
        <g transform="translate(26, 20) scale(2.5)">
          <path
            fill="#00C3FF"
            d="M2.2 1.2C1.9 1.5 1.7 2 1.7 2.6v18.8c0 .6.2 1.1.5 1.4l.1.1 10.5-10.5v-.2L2.3 1.1l-.1.1z"
          />
          <path
            fill="#FFC900"
            d="M16.3 16l-3.5-3.5v-.2l3.5-3.5.1.1 4.2 2.4c1.2.7 1.2 1.8 0 2.5L16.4 16l-.1 0z"
          />
          <path
            fill="#FF3A44"
            d="M16.4 15.9l-3.6-3.6L2.2 22.9c.4.4 1.1.5 1.8.1l12.4-7.1z"
          />
          <path
            fill="#00F076"
            d="M16.4 8.7L4 1.6C3.3 1.2 2.6 1.3 2.2 1.7l10.6 10.6 3.6-3.6z"
          />
        </g>
        <text
          x="96"
          y="63"
          fill="#000000"
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
          fontSize="36"
          fontWeight="500"
          letterSpacing="-0.5"
        >
          Google Play
        </text>
      </svg>
    );
  }

  // 2. AppIconControleInjetaveis — azul-marinho, engrenagem verde-menta, seringa laranja, check verde/ciano
  if (fallbackType === 'appIcon') {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label={alt}
      >
        <defs>
          <linearGradient id="ci-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#041A33" />
            <stop offset="100%" stopColor="#082D52" />
          </linearGradient>
          <linearGradient id="ci-liquid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFA028" />
          </linearGradient>
          <linearGradient id="ci-check" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#00BFA5" />
            <stop offset="100%" stopColor="#2CE58F" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" rx="26" fill="url(#ci-bg)" />
        {/* Engrenagem verde-ciano */}
        <g transform="translate(60,60)">
          <circle
            r="34"
            fill="none"
            stroke="#3EE0B0"
            strokeWidth="12"
            strokeDasharray="13 13.7"
          />
          <circle r="27" fill="none" stroke="#3EE0B0" strokeWidth="7" />
        </g>
        {/* Seringa inclinada */}
        <g transform="rotate(-45 60 60)">
          {/* Êmbolo */}
          <rect x="55" y="10" width="10" height="18" rx="2" fill="#E2E8F0" />
          <rect x="46" y="8" width="28" height="5" rx="2.5" fill="#F8FAFC" />
          <rect x="44" y="27" width="32" height="5" rx="2.5" fill="#CBD5E1" />
          {/* Corpo translúcido */}
          <rect
            x="49"
            y="32"
            width="22"
            height="54"
            rx="4"
            fill="#E0F2FE"
            fillOpacity="0.88"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          {/* Líquido laranja vibrante */}
          <rect
            x="51"
            y="52"
            width="18"
            height="32"
            rx="2.5"
            fill="url(#ci-liquid)"
          />
          {/* Ponta e agulha */}
          <path d="M55 86h10l-3 10h-4l-3-10z" fill="#CBD5E1" />
          <line
            x1="60"
            y1="96"
            x2="60"
            y2="112"
            stroke="#E2E8F0"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        {/* Check luminoso verde-ciano */}
        <path
          d="M28 58 L50 78 L96 28"
          fill="none"
          stroke="#041A33"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 58 L50 78 L96 28"
          fill="none"
          stroke="url(#ci-check)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 3. InstagramIcon — fundo preto puro + contorno de câmera gradiente
  if (fallbackType === 'instagram') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        role="img"
        aria-label={alt}
      >
        <defs>
          <linearGradient id="ig-stroke-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FCAF45" />
            <stop offset="32%" stopColor="#F77737" />
            <stop offset="66%" stopColor="#E1306C" />
            <stop offset="100%" stopColor="#833AB4" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="20" fill="#000000" />
        <rect
          x="21"
          y="21"
          width="58"
          height="58"
          rx="16"
          fill="none"
          stroke="url(#ig-stroke-grad)"
          strokeWidth="6.5"
        />
        <circle
          cx="50"
          cy="50"
          r="14"
          fill="none"
          stroke="url(#ig-stroke-grad)"
          strokeWidth="6.5"
        />
        <circle cx="66.5" cy="33.5" r="4" fill="url(#ig-stroke-grad)" />
      </svg>
    );
  }

  // 4. CodeVibeLogo — arte geométrica abstrata em curvas/fitas azul profundo, laranja e branco
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={alt}
    >
      <rect width="100" height="100" rx="20" fill="#003B73" />
      <rect x="0" y="0" width="46" height="100" rx="0" fill="#0062AC" opacity="0.55" />
      <rect x="64" y="0" width="36" height="100" fill="#FF6A00" opacity="0.92" />
      <rect x="0" y="0" width="30" height="100" fill="#FF8524" opacity="0.22" />
      <path
        d="M72 16 C40 12, 18 30, 32 48 C46 66, 78 52, 68 78 C60 92, 34 88, 22 76"
        fill="none"
        stroke="#003B73"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path
        d="M72 16 C40 12, 18 30, 32 48 C46 66, 78 52, 68 78 C60 92, 34 88, 22 76"
        fill="none"
        stroke="#FF6A00"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M70 19 C43 16, 24 31, 35 46"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.95"
      />
      <circle cx="70" cy="64" r="10" fill="#003B73" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="70" cy="64" r="4" fill="#FF8524" />
    </svg>
  );
}

// ============================================================================
// COMPONENTE: Banner Compacto e Dispensável (ControleInjetaveisBanner)
// ============================================================================

function ControleInjetaveisBanner({ onDismiss, onScrollToSection }) {
  return (
    <aside
      aria-label="Convite para o aplicativo Controle de Injetáveis"
      className="rounded-2xl p-[1px] bg-gradient-to-r from-sky-500/40 via-emerald-500/25 to-orange-500/40 shadow-sm"
    >
      <div className="bg-white dark:bg-slate-900 rounded-[15px] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <AssetIcon
            src={BRAND_ASSETS.appIcon}
            alt="Ícone do app Controle de Injetáveis"
            fallbackType="appIcon"
            className="w-10 h-10 aspect-square object-cover rounded-xl shrink-0 shadow-sm"
          />
          <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug">
            Saiu das planilhas? Organize TRT, peptídeos/GLP-1, exames e pressão no celular.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onScrollToSection}
            className="text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline px-2 py-1"
          >
            Ver recursos
          </button>

          <a
            href={APP_LINKS.playStore}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Baixar o aplicativo Controle de Injetáveis no Google Play"
            className="inline-block rounded-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          >
            <AssetIcon
              src={BRAND_ASSETS.googlePlay}
              alt="Disponível no Google Play"
              fallbackType="googlePlay"
              className="h-9 w-auto object-contain rounded-lg"
            />
          </a>

          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dispensar banner"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

// ============================================================================
// COMPONENTE: Seção Promocional Principal (ControleInjetaveisSection)
// ============================================================================

function ControleInjetaveisSection() {
  const [mockupTab, setMockupTab] = useState('cronograma'); // 'cronograma' | 'curva' | 'exames'

  return (
    <section
      id="app-controle-injetaveis"
      aria-labelledby="ci-heading"
      className="scroll-mt-28 rounded-3xl p-[1px] bg-gradient-to-br from-sky-500/40 via-emerald-500/20 to-orange-500/35 shadow-lg"
    >
      <div className="bg-white dark:bg-slate-900 rounded-[23px] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Coluna Esquerda */}
          <div className="lg:col-span-7 space-y-6">
            {/* Cabeçalho com Ícone 2 (56x56) */}
            <div className="flex items-center gap-4">
              <AssetIcon
                src={BRAND_ASSETS.appIcon}
                alt="Ícone do aplicativo Controle de Injetáveis"
                fallbackType="appIcon"
                className="w-14 h-14 aspect-square object-cover rounded-2xl shadow-md shrink-0"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  APLICATIVO OFICIAL • ANDROID
                </p>
                <p className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                  Controle de Injetáveis
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2
                id="ci-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
              >
                Precisão e segurança para seu protocolo no bolso
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Saia das planilhas e anotações soltas. Centralize TRT, peptídeos/GLP-1, curvas farmacocinéticas, exames e pressão arterial em um só lugar seguro.
              </p>
            </div>

            {/* 4 mini-cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Cronograma &amp; Mix Seguro
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Frascos, desconto automático, rodízio, fila anti-spam e soma de volumes compatíveis.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Planejador &amp; Curvas Pico-Vale
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  GLP-1/incretinas, HGH, hCG, LC-MS/MS vs. ECLIA e Mapa Corporal de Risco.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                  Exames &amp; Pressão (MRPA)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Baseline 90/180/365d, alertas de interferência e diário SBC 2025 pronto para consulta.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                  PeptideDB BR &amp; Privacidade
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  117 compostos, Reconstituição, Seringa Virtual, IA com mascaramento LGPD e biometria.
                </p>
              </div>
            </div>

            {/* CTA Principal da Play Store (Ícone 1) */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={APP_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baixar o aplicativo Controle de Injetáveis no Google Play"
                className="inline-block rounded-xl hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sky-500 transition shadow-sm"
              >
                <AssetIcon
                  src={BRAND_ASSETS.googlePlay}
                  alt="Disponível no Google Play"
                  fallbackType="googlePlay"
                  className="h-11 sm:h-12 w-auto object-contain rounded-xl"
                />
              </a>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Gratuito • Plano PRO opcional • PT / EN / ES
              </span>
            </div>

            {/* Links secundários: CodeVibe Studio (Ícone 4) & Instagram (Ícone 3) */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <a
                href={APP_LINKS.studio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conhecer outros projetos da CodeVibe Studio"
                className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition"
              >
                <AssetIcon
                  src={BRAND_ASSETS.codeVibeLogo}
                  alt="Logo CodeVibe Studio"
                  fallbackType="codeVibeLogo"
                  className="w-8 h-8 aspect-square object-cover rounded-xl shrink-0 shadow-sm"
                />
                <span>Desenvolvido por CodeVibe Studio</span>
              </a>

              <a
                href={APP_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguir a CodeVibe Studio no Instagram"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 transition"
              >
                <AssetIcon
                  src={BRAND_ASSETS.instagram}
                  alt="Instagram"
                  fallbackType="instagram"
                  className="w-7 h-7 aspect-square object-cover rounded-lg shrink-0 dark:border dark:border-slate-700/70"
                />
                <span>@codevibestudio</span>
              </a>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Caráter organizacional e educacional; não substitui avaliação ou prescrição médica.
            </p>
          </div>

          {/* Coluna Direita: Mockup Interativo de Smartphone */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[330px] rounded-[2.2rem] p-3 bg-slate-900 dark:bg-slate-950 border-4 border-slate-800 shadow-2xl">
              <div className="rounded-[1.6rem] bg-slate-50 dark:bg-slate-900 p-4 space-y-3.5 text-slate-900 dark:text-slate-100">
                {/* Topo do app com Ícone 2 */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <AssetIcon
                      src={BRAND_ASSETS.appIcon}
                      alt="Controle de Injetáveis"
                      fallbackType="appIcon"
                      className="w-7 h-7 aspect-square object-cover rounded-lg shrink-0"
                    />
                    <span className="text-xs font-extrabold tracking-tight">
                      Controle de Injetáveis
                    </span>
                  </div>
                  <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    Android
                  </span>
                </div>

                {/* 3 micro-abas clicáveis */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-[10.5px] font-bold">
                  {[
                    { id: 'cronograma', label: 'Cronograma' },
                    { id: 'curva', label: 'Curva PK' },
                    { id: 'exames', label: 'Exames & MRPA' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setMockupTab(t.id)}
                      className={`py-1.5 px-1 rounded-lg transition ${
                        mockupTab === t.id
                          ? 'bg-white dark:bg-slate-950 text-sky-600 dark:text-sky-400 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {mockupTab === 'cronograma' && (
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <div className="flex justify-between text-[10.5px] font-bold">
                        <span>Desconto do frasco</span>
                        <span className="text-emerald-600 dark:text-emerald-400">72% restante</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <p className="text-[10.5px] font-bold">Checklist de rodízio</p>
                      <div className="grid grid-cols-3 gap-1.5 text-[10px] font-semibold text-center">
                        <span className="py-1 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">Deltóide</span>
                        <span className="py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500">Glúteo</span>
                        <span className="py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500">Abdômen</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25 text-[10.5px] font-bold text-sky-800 dark:text-sky-300">
                      Mix Seguro: volumes compatíveis na mesma seringa.
                    </div>
                  </div>
                )}

                {mockupTab === 'curva' && (
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <p className="text-[10.5px] font-bold mb-1">Curva pico-vale ilustrativa (PK)</p>
                      <svg viewBox="0 0 240 80" className="w-full h-auto block" aria-label="Curva pico-vale ilustrativa">
                        <path
                          d="M6 58 C28 14, 58 20, 84 44 C112 68, 136 12, 166 32 C192 48, 212 22, 234 38"
                          fill="none"
                          stroke="#0ea5e9"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M6 62 C28 24, 58 28, 84 48 C112 70, 136 20, 166 38 C192 52, 212 28, 234 42"
                          fill="none"
                          stroke="#64748b"
                          strokeWidth="1.8"
                          strokeDasharray="4 3"
                        />
                      </svg>
                      <div className="flex justify-between text-[9.5px] text-slate-500 mt-1">
                        <span>LC-MS/MS (sólida)</span>
                        <span>ECLIA (tracejada)</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 px-1">
                      Suporte a GLP-1/incretinas, HGH, hCG e ésteres hormonais.
                    </p>
                  </div>
                )}

                {mockupTab === 'exames' && (
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                      <p className="text-[10.5px] font-bold">Médias MRPA (ref. SBC 2025)</p>
                      <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                        118 / 76 mmHg
                      </p>
                      <p className="text-[9.5px] text-slate-500">Relatório pronto para levar ao médico</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      <p className="text-[10.5px] font-bold mb-1.5">Periodicidade de exames</p>
                      <div className="grid grid-cols-4 gap-1 text-[9.5px] font-bold text-center">
                        {['Base', '90d', '180d', '365d'].map((d, i) => (
                          <span
                            key={d}
                            className={`py-1 rounded-md ${
                              i === 0
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2.5">
              Prévia ilustrativa interativa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// APLICAÇÃO PRINCIPAL: App (Mapa da Testosterona — Edição 2026)
// ============================================================================

export default function App() {
  const [dark, setDark] = useState(true);
  const [unit, setUnit] = useState('ngdL'); // 'ngdL' | 'nmolL'
  const [activeTab, setActiveTab] = useState('regua');
  const [showBanner, setShowBanner] = useState(true);

  // Aba 1 — Régua da Fronteira (100 a 3000 ng/dL)
  const [sliderT, setSliderT] = useState(542);

  // Aba 2 — Dose × Retorno
  const [bhasinMode, setBhasinMode] = useState('overview'); // 'overview' | 'ffm' | 'tt' | 'return'
  const [selectedDose, setSelectedDose] = useState(125);

  // Aba 5 — Glossário
  const [glossarySearch, setGlossarySearch] = useState('');

  const scrollToAppSection = useCallback(() => {
    const el = document.getElementById('app-controle-injetaveis');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleShareWhatsApp = useCallback(() => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const msg = [
      `*Mapa da Testosterona — Evidência vs. Mito (Edição 2026)*`,
      '',
      '• SBEM/SBU/ABEMSS 2026: deficiência < 264 ng/dL (sintomas + 2 coletas jejum 7h–10h).',
      '• Zona cinzenta: 264–350 ng/dL (T livre Vermeulen, corte 6,5 ng/dL).',
      '• Alvo clínico de TRT: 450–600 ng/dL.',
      '• Bhasin 2001: 125 mg (+3,4 kg FFM), 300 mg (+5,2 kg), 600 mg (+7,9 kg).',
      '• Retenção pós-ciclo real (JCEM 2026): +4,4 kg FFM → +1,2 kg meses depois.',
      '',
      url ? `Acesse: ${url}` : '',
      'Conteúdo educativo. Não substitui avaliação médica.',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  }, []);

  // Classificação dinâmica da Régua
  const rulerZone = useMemo(() => {
    if (sliderT < 264) {
      return {
        label: 'Hipogonadismo / deficiência (< 264 ng/dL)',
        tone: 'bg-sky-500/10 border-sky-500/30 text-sky-900 dark:text-sky-200',
        desc: 'Com sintomas e 2 coletas em jejum entre 7h–10h (~4 semanas de intervalo) — SBEM/SBU/ABEMSS 2026.',
      };
    }
    if (sliderT <= 350) {
      return {
        label: 'Zona cinzenta (264–350 ng/dL)',
        tone: 'bg-slate-500/10 border-slate-500/30 text-slate-900 dark:text-slate-200',
        desc: 'Exige testosterona livre calculada via fórmula de Vermeulen (SHBG e albumina; corte 6,5 ng/dL).',
      };
    }
    if (sliderT <= 450) {
      return {
        label: 'Normal baixa (350–450 ng/dL)',
        tone: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200',
        desc: 'Afasta hipogonadismo segundo o posicionamento SBEM/SBU/ABEMSS 2026.',
      };
    }
    if (sliderT <= 600) {
      return {
        label: 'Alvo típico de TRT clínica (450–600 ng/dL)',
        tone: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-950 dark:text-emerald-200',
        desc: 'Faixa média fisiológica recomendada por SBEM/SBU/ABEMSS 2026 e AUA.',
      };
    }
    if (sliderT <= 916) {
      return {
        label: 'Fisiológica alta (600–916 ng/dL)',
        tone: 'bg-teal-500/10 border-teal-500/30 text-teal-900 dark:text-teal-200',
        desc: 'Até o limite superior padronizado da Endocrine Society (916 ng/dL).',
      };
    }
    if (sliderT <= 1200) {
      return {
        label: '“TRT+” / Sports TRT (916–1.200 ng/dL)',
        tone: 'bg-amber-500/10 border-amber-500/35 text-amber-900 dark:text-amber-200',
        desc: 'Termo popular, não médico; se contínuo ou com 2º composto, já atua farmacologicamente como ciclo leve.',
      };
    }
    return {
      label: 'Suprafisiológico / Ciclo (> 1.200 ng/dL)',
      tone: 'bg-rose-500/10 border-rose-500/35 text-rose-900 dark:text-rose-200',
      desc: 'No Brasil, a Resolução CFM nº 2.333/2023 proíbe prescrição estética ou esportiva.',
    };
  }, [sliderT]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return GLOSSARY_ITEMS;
    return GLOSSARY_ITEMS.filter(
      (g) => g.term.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const rulerX = (val, w = 740, pad = 26) =>
    pad + ((Math.min(3000, Math.max(100, val)) - 100) / (3000 - 100)) * (w - pad * 2);

  const tabs = [
    { id: 'regua', label: 'Régua da Fronteira' },
    { id: 'dose', label: 'Dose × Retorno' },
    { id: 'tpc', label: 'Pós-Ciclo, TPC & Segurança' },
    { id: 'redes', label: 'Termômetro das Redes' },
    { id: 'glossario', label: 'Glossário & Referências' },
  ];

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors overflow-x-hidden">
        {/* ================= HEADER STICKY ================= */}
        <header className="sticky top-0 z-40 backdrop-blur-md bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h1 className="text-base sm:text-xl font-extrabold tracking-tight leading-tight">
                  {DATA_CONFIG.title}
                </h1>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {DATA_CONFIG.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Alternador global ng/dL <-> nmol/L */}
                <div
                  className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold"
                  role="group"
                  aria-label="Alternar unidade de testosterona"
                >
                  <button
                    type="button"
                    onClick={() => setUnit('ngdL')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${
                      unit === 'ngdL'
                        ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    ng/dL
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('nmolL')}
                    className={`px-2.5 py-1.5 rounded-lg transition ${
                      unit === 'nmolL'
                        ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    nmol/L
                  </button>
                </div>

                {/* Alternador Claro / Escuro */}
                <button
                  type="button"
                  onClick={() => setDark((d) => !d)}
                  aria-label="Alternar tema claro ou escuro"
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                >
                  {dark ? 'Claro' : 'Escuro'}
                </button>

                {/* Botão WhatsApp */}
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition"
                >
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Navegação por 5 Abas */}
            <nav className="flex items-center gap-1.5 overflow-x-auto pb-0.5" aria-label="Abas do painel">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                    activeTab === t.id
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* ================= CONTEÚDO PRINCIPAL ================= */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Banner compacto e dispensável logo abaixo da navegação */}
          {showBanner && (
            <ControleInjetaveisBanner
              onDismiss={() => setShowBanner(false)}
              onScrollToSection={scrollToAppSection}
            />
          )}

          {/* ---------- ABA 1: RÉGUA DA FRONTEIRA ---------- */}
          {activeTab === 'regua' && (
            <div className="space-y-6">
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold">
                    Régua da Fronteira (TRT vs. TRT+ vs. Ciclo)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Classificador interativo de {formatT(100, unit)} a {formatT(3000, unit)} (1 nmol/L ≈ 28,842 ng/dL).
                  </p>
                </div>

                {/* Régua SVG Horizontal */}
                <div className="overflow-x-auto">
                  <svg viewBox="0 0 740 120" className="w-full min-w-[600px] h-auto block" role="img" aria-label="Régua de zonas de testosterona">
                    {[
                      { a: 100, b: 264, fill: '#3b82f6', lbl: '<264' },
                      { a: 264, b: 350, fill: '#64748b', lbl: 'Zona' },
                      { a: 350, b: 450, fill: '#10b981', lbl: 'Normal' },
                      { a: 450, b: 600, fill: '#059669', lbl: 'TRT' },
                      { a: 600, b: 916, fill: '#0d9488', lbl: 'Fisiol. alta' },
                      { a: 916, b: 1200, fill: '#f59e0b', lbl: 'TRT+' },
                      { a: 1200, b: 3000, fill: '#f43f5e', lbl: 'Suprafisiológico / Ciclo' },
                    ].map((z) => {
                      const x1 = rulerX(z.a);
                      const x2 = rulerX(z.b);
                      return (
                        <g key={z.lbl}>
                          <rect x={x1} y={40} width={Math.max(2, x2 - x1)} height={34} rx={3} fill={z.fill} />
                          {x2 - x1 > 40 && (
                            <text x={(x1 + x2) / 2} y={61} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">
                              {z.lbl}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {[264, 350, 450, 600, 916, 1200, 3000].map((v) => (
                      <g key={v}>
                        <line x1={rulerX(v)} y1={32} x2={rulerX(v)} y2={78} stroke={dark ? '#cbd5e1' : '#334155'} strokeWidth="1" strokeDasharray="3 2" />
                        <text x={rulerX(v)} y={26} textAnchor="middle" fontSize="9" fontWeight="700" fill={dark ? '#cbd5e1' : '#334155'}>
                          {formatT(v, unit, false)}
                        </text>
                      </g>
                    ))}
                    <polygon points={`${rulerX(sliderT) - 7},78 ${rulerX(sliderT) + 7},78 ${rulerX(sliderT)},90`} fill={dark ? '#f8fafc' : '#0f172a'} />
                    <text x={rulerX(sliderT)} y={108} textAnchor="middle" fontSize="11" fontWeight="800" fill={dark ? '#38bdf8' : '#0284c7'}>
                      {formatT(sliderT, unit)}
                    </text>
                  </svg>
                </div>

                {/* Controles slider + input */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
                  <div className="lg:col-span-6 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <label htmlFor="slider-t">Ajustar testosterona total (ng/dL):</label>
                      <input
                        id="slider-t"
                        type="number"
                        min={100}
                        max={3000}
                        value={sliderT}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (!Number.isNaN(v)) setSliderT(Math.min(3000, Math.max(100, v)));
                        }}
                        className="w-24 px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-right font-bold"
                      />
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={3000}
                      step={5}
                      value={sliderT}
                      onChange={(e) => setSliderT(Number(e.target.value))}
                      className="w-full accent-sky-600 cursor-pointer"
                    />
                  </div>
                  <div className={`lg:col-span-6 rounded-xl p-3.5 border text-xs leading-relaxed ${rulerZone.tone}`}>
                    <p className="font-extrabold text-sm mb-1">{rulerZone.label}</p>
                    <p>{rulerZone.desc}</p>
                  </div>
                </div>

                {/* Marcadores de contexto */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <strong className="block text-sky-600 dark:text-sky-400 mb-1">AUA &amp; Endocrine Society (jul. 2026)</strong>
                    AUA: corte 300 ng/dL e alvo 450–600 ng/dL. Endocrine Society: IMC &gt; 27 tem perda de peso como primeira linha.
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <strong className="block text-emerald-600 dark:text-emerald-400 mb-1">SBEM / SBU / ABEMSS 2026</strong>
                    Injetáveis e gel: <strong>Classe I, Nível A</strong>. Implantes hormonais: <strong>Classe III, Nível B</strong> (não recomendados por policitemia secundária).
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <strong className="block text-amber-600 dark:text-amber-400 mb-1">Monitoramento de Hematócrito</strong>
                    Atenção/intervenção geralmente em <strong>≥54%</strong> (com alerta em 50% em algumas práticas clínicas).
                  </div>
                </div>
              </section>

              {/* Tabela-régua comparativa */}
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm sm:text-base font-bold">
                    Tabela-Régua: TRT Clínica vs. “TRT+” vs. Ciclo vs. Blast &amp; Cruise vs. TPC
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 uppercase text-[10.5px] text-slate-500">
                      <tr>
                        <th className="px-4 py-2.5">Categoria</th>
                        <th className="px-4 py-2.5">Faixa / Status</th>
                        <th className="px-4 py-2.5">Resumo clínico</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">TRT Clínica</td>
                        <td className="px-4 py-3 whitespace-nowrap">{formatT(450, unit, false)}–{formatT(600, unit)}</td>
                        <td className="px-4 py-3">Reposição fisiológica comprovada; monitorar hematócrito, PSA e pressão.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap">“TRT+” / Sports TRT</td>
                        <td className="px-4 py-3 whitespace-nowrap">{formatT(916, unit, false)}–{formatT(1200, unit)}</td>
                        <td className="px-4 py-3">Termo popular, não médico; contínuo ou com 2º composto = ciclo leve.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap">Ciclo</td>
                        <td className="px-4 py-3 whitespace-nowrap">&gt; {formatT(1200, unit)}</td>
                        <td className="px-4 py-3">Suprafisiológico; proibido para estética/esporte (CFM nº 2.333/2023).</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap">Blast &amp; Cruise</td>
                        <td className="px-4 py-3 whitespace-nowrap">Contínuo</td>
                        <td className="px-4 py-3">Alterna doses altas e baixas sem pausa total; supressão crônica do eixo HPT.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">TPC</td>
                        <td className="px-4 py-3 whitespace-nowrap">Pós-parada</td>
                        <td className="px-4 py-3">SERMs e/ou hCG; sem protocolo formal aprovado em diretriz por falta de ECRs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ---------- ABA 2: DOSE × RETORNO ---------- */}
          {activeTab === 'dose' && (
            <div className="space-y-6">
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold">
                      Bhasin et al., 2001 — Dose × Retorno
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Am J Physiol Endocrinol Metab 2001;281(6):E1172-81 • 61 homens (18–35 anos), 54 concluintes, 20 sem, GnRH + enantato semanal, sem treino resistido.
                    </p>
                  </div>
                  <div className="inline-flex flex-wrap rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
                    {[
                      { id: 'overview', label: 'Visão Geral' },
                      { id: 'ffm', label: 'FFM vs. Dose' },
                      { id: 'tt', label: 'Testosterona Sérica' },
                      { id: 'return', label: 'Retorno / 100 mg' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBhasinMode(m.id)}
                        className={`px-2.5 py-1.5 rounded-lg transition ${
                          bhasinMode === m.id
                            ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                            : 'text-slate-500'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gráfico SVG Bhasin 2001 */}
                <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 overflow-x-auto">
                  {(bhasinMode === 'overview' || bhasinMode === 'ffm') && (
                    <svg viewBox="0 0 680 250" className="w-full min-w-[520px] h-auto block">
                      {[0, 2, 4, 6, 8].map((kg) => {
                        const y = 200 - (kg / 9) * 160;
                        return (
                          <g key={kg}>
                            <line x1={50} y1={y} x2={640} y2={y} stroke={dark ? '#1e293b' : '#e2e8f0'} />
                            <text x={42} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b">+{kg}</text>
                          </g>
                        );
                      })}
                      {BHASIN_2001.map((d, i) => {
                        const cx = 110 + i * 116;
                        const bh = d.ffm ? (d.ffm / 9) * 160 : 22;
                        const by = 200 - bh;
                        return (
                          <g key={d.dose} onClick={() => setSelectedDose(d.dose)} className="cursor-pointer">
                            <rect
                              x={cx - 28}
                              y={by}
                              width={56}
                              height={bh}
                              rx={6}
                              fill={d.ffm ? '#10b981' : '#64748b'}
                              fillOpacity={selectedDose === d.dose ? 1 : 0.72}
                            />
                            <text x={cx} y={by - 7} textAnchor="middle" fontSize="11" fontWeight="700" fill={d.ffm ? '#10b981' : '#94a3b8'}>
                              {d.ffm ? `+${fmtDec(d.ffm, 1)} kg` : 'N/S'}
                            </text>
                            <text x={cx} y={220} textAnchor="middle" fontSize="11" fontWeight="700" fill={dark ? '#f1f5f9' : '#0f172a'}>
                              {d.dose} mg/sem
                            </text>
                            <text x={cx} y={235} textAnchor="middle" fontSize="9.5" fill="#64748b">
                              n={d.n} • {formatT(d.tNgDl, unit, false)}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}

                  {bhasinMode === 'tt' && (
                    <svg viewBox="0 0 680 250" className="w-full min-w-[520px] h-auto block">
                      {BHASIN_2001.map((d, i) => {
                        const cx = 110 + i * 116;
                        const bh = (d.tNgDl / 2600) * 165;
                        const by = 205 - bh;
                        return (
                          <g key={d.dose}>
                            <rect x={cx - 28} y={by} width={56} height={bh} rx={6} fill="#3b82f6" />
                            <text x={cx} y={by - 7} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3b82f6">
                              {formatT(d.tNgDl, unit)}
                            </text>
                            <text x={cx} y={225} textAnchor="middle" fontSize="11" fontWeight="700" fill={dark ? '#f1f5f9' : '#0f172a'}>
                              {d.dose} mg/sem
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}

                  {bhasinMode === 'return' && (
                    <svg viewBox="0 0 680 230" className="w-full min-w-[520px] h-auto block">
                      {[
                        { lbl: '125 mg (médio)', val: 2.72, color: '#f59e0b' },
                        { lbl: '300 mg (médio)', val: 1.73, color: '#f59e0b' },
                        { lbl: '125→300 (marg.)', val: 1.03, color: '#3b82f6' },
                        { lbl: '600 mg (médio)', val: 1.32, color: '#f59e0b' },
                        { lbl: '300→600 (marg.)', val: 0.9, color: '#3b82f6' },
                      ].map((b, i) => {
                        const cx = 92 + i * 124;
                        const h = (b.val / 3.0) * 145;
                        return (
                          <g key={b.lbl}>
                            <rect x={cx - 30} y={180 - h} width={60} height={h} rx={6} fill={b.color} />
                            <text x={cx} y={172 - h} textAnchor="middle" fontSize="11" fontWeight="800" fill={b.color}>
                              {fmtDec(b.val, 2)} kg
                            </text>
                            <text x={cx} y={200} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={dark ? '#f1f5f9' : '#0f172a'}>
                              {b.lbl}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  <strong>Notas:</strong> “kg/100 mg” é conta derivada dos dados do estudo e FFM inclui músculo, água e demais tecidos magros. Correlação FFM vs. log(T): <strong>r = 0,73, P = 0,0001</strong>; IGF-I: <strong>r = 0,55, P = 0,0001</strong>; queda de HDL/SHBG e aumento de hemoglobina; sem mudança significativa em função sexual, humor, cognição visuoespacial e PSA.
                </p>
              </section>

              {/* Retenção Pós-Ciclo Real (JCEM 2026) + Redução de Danos (Eur J Endocrinol 2026) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
                  <h3 className="text-base font-bold">
                    Retenção Pós-Ciclo Real (Verdegaal, Bond, Smit et al., JCEM 2026)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {RETENTION_2026.map((r) => (
                      <div key={r.label} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                        <p className="font-bold">{r.label}</p>
                        <div>
                          <div className="flex justify-between mb-1"><span>Fim do ciclo</span><strong className="text-rose-500">+{fmtDec(r.endCycle, 1)} kg</strong></div>
                          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-rose-500" style={{ width: `${(r.endCycle / 5.2) * 100}%` }} /></div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1"><span>Meses após parar</span><strong className="text-emerald-500">+{fmtDec(r.postCycle, 1)} kg</strong></div>
                          <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${(r.postCycle / 5.2) * 100}%` }} /></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2 text-xs leading-relaxed">
                  <h3 className="text-base font-bold">Redução de Danos (Verdegaal et al., Eur J Endocrinol 2026)</h3>
                  <p>99 homens vs. coorte histórica (n = 100):</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>12%</strong> desistiram de iniciar o ciclo.</li>
                    <li>Dose acumulada caiu de <strong>19.410 mg → 6.323 mg</strong> (−<strong>13.087 mg</strong>).</li>
                    <li>~<strong>62%</strong> repetem ciclos no ano seguinte.</li>
                  </ul>
                </section>
              </div>

              {/* Cartões de contexto por idade/treino */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CONTEXT_STUDIES.map((st) => (
                  <div key={st.title} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-xs leading-relaxed">
                    <p className="font-bold text-sm">{st.title}</p>
                    <p className="text-[11px] text-sky-600 dark:text-sky-400 font-semibold mt-0.5 mb-2">{st.meta}</p>
                    <p className="text-slate-600 dark:text-slate-300">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------- ABA 3: PÓS-CICLO, TPC & SEGURANÇA ---------- */}
          {activeTab === 'tpc' && (
            <div className="space-y-6">
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                <div>
                  <h2 className="text-lg font-bold">Recuperação em 12 meses — BJU Int (out. 2025 / jan. 2026)</h2>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                    Coorte retrospectiva (não é ECR). Recuperação hormonal espontânea em 6 a 12 meses em todos os grupos.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold mb-3">Normozoospermia em 12 meses (%)</p>
                    <svg viewBox="0 0 380 128" className="w-full h-auto block">
                      {BJU_2026.normozoospermia.map((b, i) => (
                        <g key={b.label}>
                          <text x={0} y={24 + i * 38} fontSize="10.5" fontWeight="700" fill={dark ? '#e2e8f0' : '#0f172a'}>{b.label}</text>
                          <rect x={125} y={11 + i * 38} width={(b.value / 100) * 195} height={19} rx={6} fill={b.color} />
                          <text x={132 + (b.value / 100) * 195} y={24 + i * 38} fontSize="11" fontWeight="800" fill={b.color}>{fmtDec(b.value, 1)}%</text>
                        </g>
                      ))}
                    </svg>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold mb-3">Aumento de volume testicular ≥20% (%)</p>
                    <svg viewBox="0 0 380 96" className="w-full h-auto block">
                      {BJU_2026.volumeGain.map((b, i) => (
                        <g key={b.label}>
                          <text x={0} y={26 + i * 40} fontSize="10.5" fontWeight="700" fill={dark ? '#e2e8f0' : '#0f172a'}>{b.label}</text>
                          <rect x={125} y={13 + i * 40} width={(b.value / 100) * 195} height={19} rx={6} fill={b.color} />
                          <text x={132 + (b.value / 100) * 195} y={26 + i * 40} fontSize="11" fontWeight="800" fill={b.color}>{fmtDec(b.value, 1)}%</text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
                  <h3 className="text-sm font-bold">HAARLEM / Endocrine Connections (set. 2026 — Smit et al.)</h3>
                  <p>Maioria recupera espontaneamente; nenhuma diretriz formal recomenda TPC por falta de ECRs; homens mais velhos ou com T basal menor recuperam mais devagar.</p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
                  <h3 className="text-sm font-bold">Society for Endocrinology UK (set. 2026) &amp; TRAVERSE (NEJM 2023)</h3>
                  <p>Posicionamento UK (Grant et al.) orienta retirada segura. TRAVERSE (&gt;5.200 homens, 1–4 anos): sem aumento expressivo de infarto/AVC, mas ~50% aumento relativo em embolia pulmonar, mais fraturas ósseas e sinal de fibrilação atrial. Alerta hematócrito ≥54%.</p>
                </div>
              </div>
            </div>
          )}

          {/* ---------- ABA 4: TERMÔMETRO DAS REDES ---------- */}
          {activeTab === 'redes' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {SOCIAL_AUDITS.map((a) => (
                  <section key={a.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
                    <div>
                      <h2 className="text-base font-bold">{a.title}</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{a.subtitle}</p>
                    </div>
                    <div className="space-y-2.5">
                      {a.bars.map((b) => (
                        <div key={b.label} className="space-y-1 text-xs">
                          <div className="flex justify-between font-semibold">
                            <span>{b.label}</span>
                            <span style={{ color: b.color }}>{b.display || `${b.value}%`}</span>
                          </div>
                          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${b.value}%`, backgroundColor: b.color }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                  <strong className="block text-sm mb-1">Instagram Brasil (IJPHM, jan. 2026)</strong>
                  116 posts (set. 2024–fev. 2025) de nutrólogo brasileiro sobre dúvidas reais de ciclos nas redes sociais.
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                  <strong className="block text-sm mb-1">Global Drug Survey 2024 (Piatkowski et al., nov. 2025)</strong>
                  854 usuários (95,6% homens), mapeando padrões de ciclo, blast &amp; cruise, pureza incerta e barreiras ao suporte médico.
                </div>
              </div>
            </div>
          )}

          {/* ---------- ABA 5: GLOSSÁRIO & REFERÊNCIAS ---------- */}
          {activeTab === 'glossario' && (
            <div className="space-y-6">
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <h2 className="text-lg font-bold">Glossário</h2>
                  <input
                    type="search"
                    placeholder="Buscar termo..."
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    className="w-full sm:w-64 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {filteredGlossary.map((g) => (
                    <div key={g.term} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                      <p className="text-sm font-bold">{g.term}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{g.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-3">
                <h3 className="text-base font-bold">Referências Citadas</h3>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {REFERENCES_LIST.map((ref) => (
                    <li key={ref}>{ref}</li>
                  ))}
                </ol>
              </section>
            </div>
          )}

          {/* Seção Promocional Principal do Controle de Injetáveis */}
          <ControleInjetaveisSection />
        </main>

        {/* ================= FOOTER INSTITUCIONAL LIMPO ================= */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-7 px-4 sm:px-6 lg:px-8 mt-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-5 text-xs text-slate-500 dark:text-slate-400">
            <div className="space-y-1 max-w-2xl">
              <p className="font-bold text-slate-800 dark:text-slate-100">
                Mapa da Testosterona — Evidência vs. Mito (Edição 2026)
              </p>
              <p>{DATA_CONFIG.disclaimer}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={APP_LINKS.studio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conhecer a CodeVibe Studio"
                className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition"
              >
                <AssetIcon
                  src={BRAND_ASSETS.codeVibeLogo}
                  alt="Logo CodeVibe Studio"
                  fallbackType="codeVibeLogo"
                  className="w-6 h-6 aspect-square object-cover rounded-lg"
                />
                <span>CodeVibe Studio</span>
              </a>

              <a
                href={APP_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguir @codevibestudio no Instagram"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 transition"
              >
                <AssetIcon
                  src={BRAND_ASSETS.instagram}
                  alt="Instagram"
                  fallbackType="instagram"
                  className="w-6 h-6 aspect-square object-cover rounded-md dark:border dark:border-slate-700/70"
                />
                <span>@codevibestudio</span>
              </a>

              <a
                href={APP_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Baixar o aplicativo Controle de Injetáveis no Google Play"
                className="inline-flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
              >
                <AssetIcon
                  src={BRAND_ASSETS.appIcon}
                  alt="Controle de Injetáveis"
                  fallbackType="appIcon"
                  className="w-6 h-6 aspect-square object-cover rounded-lg"
                />
                <span>Controle de Injetáveis</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}