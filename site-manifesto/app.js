// A página principal usa só este modelo; os outros ficam em graficos.html
const MODELO_PADRAO = 'quadratica';

/**
 * =========================================================================
 * 2. MANIFESTO PADRÃO — DERRETIMENTO DAS CALOTAS POLARES (3 EIXOS)
 * =========================================================================
 */
const DEFAULT_MANIFESTO = {
  institution: 'UFRN • DIMAp',
  team: 'Alexandre Ribeiro Nunes Filho, André Lucas Gonçalves Gomes, Andriel Vinicius de Medeiros Fernandes, Maria Paz Marcato, Raoni Marti Silvestre Silva, Rhyan Victor Rocha Mender, Thiago Freire Cavalcante e Jefferson Tafarel Fernandes Rocha',
  title1: '01 // O APOCALIPSE NUMÉRICO JÁ CHEGOU',
  body1: 'Estamos em um apocalipse numérico. Já se foi o tempo de apenas diminuir as emissões de carbono para nos mantermos: devido à displicência global com o meio ambiente — em especial do capitalismo de primeiro mundo — já sofremos com o futuro que nos foi alertado décadas atrás. Todo ano é o ano mais quente dos últimos 200 anos, sempre prestes a ser superado pelo próximo. Em vez de focar nossos esforços enquanto humanidade para descarbonizar o mundo, temos Elon Musk inventando carros que dão mortal e centenas de datacenters sendo construídos para alimentar a bolha da IA. Mais uma vez, é mais fácil vislumbrar o fim do mundo do que o fim do capitalismo. A natureza sempre deu seus sinais, os dados também — e agora temos que lidar com o super El Niño, mais uma prova do nosso fracasso.',
  title2: '02 // A MASSA POLAR ESTÁ DIMINUINDO',
  body2: 'Esse fracasso não é abstrato; ele aparece direto nos registros de perda de massa da Antártica e da Groenlândia. Não estamos falando apenas de gelo flutuante recuando, mas de bilhões de toneladas de gelo continental derretendo e sendo despejadas nos oceanos ano após ano. A série histórica conta essa história sem margem para negacionismo: perdemos {PERDA_ANUAL} e, se tudo continuar como está, a previsão científica nos leva ao limiar crítico da {CALOTA_CRITICA}, de {LIMITE}, em {DIA_X}. Cada bilhão de toneladas perdido nos polos significa elevação do nível do mar, erosão costeira e eventos extremos que atingem primeiro as populações vulneráveis e as periferias litorâneas do Sul Global.',
  title3: '03 // A TRANSIÇÃO ENERGÉTICA PASSA PELA LUTA DE CLASSES',
  body3: 'O cenário é crítico, mas não estamos condenados a assistir de braços cruzados ao relógio zerar. Não estamos mais no ponto de evitar que a crise chegue — ela já está aqui, e nossa tarefa agora é lutar para reverter essa trajetória. Essa virada exige encarar a raiz do problema: a transição energética e a sobrevivência ambiental são inseparáveis da luta de classes. Enquanto os donos dos meios de produção ditarem o ritmo da economia, qualquer avanço tecnológico será capturado para gerar mais lucro, e não para salvar o planeta. Enfraquecer o poder do capital e arrancar as decisões estratégicas das mãos dos poluidores é o que abre espaço real para políticas que priorizem a preservação da vida acima do mercado. Portanto, organize-se.'
};

const STORAGE_KEY = 'boletim_climatico_mmq_degelo_polar_v2';

function loadManifesto() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_MANIFESTO, ...JSON.parse(saved) } : { ...DEFAULT_MANIFESTO };
  } catch (e) {
    return { ...DEFAULT_MANIFESTO };
  }
}

function saveManifesto(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // Fallback silencioso
  }
}

/**
 * =========================================================================
 * 3. ESTADO GLOBAL DA APLICAÇÃO
 * =========================================================================
 */
const state = {
  datasetId: DATA_FOLDER_CATALOG[0].id,
  activeFileName: DATA_FOLDER_CATALOG[0].fileName,
  activeFilePath: DATA_FOLDER_CATALOG[0].path,
  sourceName: DATA_FOLDER_CATALOG[0].path,
  variableName: DATA_FOLDER_CATALOG[0].variableName,
  unit: DATA_FOLDER_CATALOG[0].unit,
  criticalLimit: DATA_FOLDER_CATALOG[0].criticalLimit,
  modelo: MODELO_PADRAO,
  rows: [], 
  resumo: null, // { dataset: { modelo: { a, b, c, r2, sqRes, erroMedio, anoBase } } }
  model: null,
  tableFilter: 'all',
  remainingText: '00 anos e 000 dias',
  manifesto: loadManifesto(),
  rowsPorCalota: {} // CSV de cada calota, para os 4 gráficos
};
/**
 * =========================================================================
 * 4. CARREGAMENTO DOS CSVs E SELETOR DE CALOTA
 * =========================================================================
 */
function thresholdText() {
  return limiteTexto(state.criticalLimit, state.unit);
}

function updateDownloadLink() {
  const btnDownload = document.getElementById('btn-download-sample');
  if (!btnDownload) return;
  btnDownload.href = state.activeFilePath;
  btnDownload.setAttribute('download', state.activeFileName);
}

function renderDataFolderButtons() {
  const container = document.getElementById('data-folder-files');
  if (!container) return;

  container.innerHTML = DATA_FOLDER_CATALOG.map(entry => {
    const isActive = entry.fileName === state.activeFileName;
    const btnClass = isActive
      ? 'bg-posterRed text-cardpaper border-2 border-ink'
      : 'bg-cardpaper text-ink border-2 border-ink hover:bg-goldYellow';

    return `
      <div class="inline-flex items-stretch">
        <button
          type="button"
          data-load-csv="${entry.fileName}"
          class="px-2.5 py-1 font-mono text-[11px] font-bold uppercase cursor-pointer transition-colors ${btnClass}"
        >
          /data/${entry.label}
        </button>
        <a
          href="${entry.path}"
          download="${entry.fileName}"
          title="Baixar ${entry.fileName}"
          class="px-2 py-1 bg-goldYellow text-ink border-y-2 border-r-2 border-ink font-mono text-[11px] font-bold uppercase hover:bg-ink hover:text-goldYellow transition-colors flex items-center"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="square" d="M4 16v4h16v-4M12 16V4m0 12l-4-4m4 4l4-4" />
          </svg>
        </a>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-load-csv]').forEach(btn => {
    btn.addEventListener('click', () => {
      const entry = DATA_FOLDER_CATALOG.find(item => item.fileName === btn.dataset.loadCsv);
      if (entry) loadCSVFromDataFolder(entry, true);
    });
  });
}

async function loadCSVFromDataFolder(entry, notify = false) {
  try {
    if (!state.resumo) {
      state.resumo = parseResumoCSV(await fetchText(RESUMO_PATH));
    }
    // Lê as duas calotas: os 4 gráficos aparecem sempre juntos
    await Promise.all(
      DATA_FOLDER_CATALOG.map(async e => {
        state.rowsPorCalota[e.id] = parseDatasetCSV(await fetchText(e.path));
      })
    );
    const rows = state.rowsPorCalota[entry.id];

    state.datasetId = entry.id;
    state.activeFileName = entry.fileName;
    state.activeFilePath = entry.path;
    state.rows = rows;
    state.variableName = entry.variableName;
    state.unit = entry.unit;
    state.criticalLimit = entry.criticalLimit;
    state.sourceName = `${entry.path} (${rows.filter(r => r.real !== null).length} MEDIÇÕES)`;

    document.getElementById('variable-name-input').value = state.variableName;
    document.getElementById('variable-unit-input').value = state.unit;
    document.getElementById('threshold-number-input').value = state.criticalLimit;

    updateDownloadLink();
    renderDataFolderButtons();
    syncSliderRange();
    refreshAll();

    if (notify) {
      showStampToast(`ARQUIVO "${entry.path}" CARREGADO!`, 'green');
    }
  } catch (err) {
    console.error(err);
    showStampToast(
      `NÃO FOI POSSÍVEL LER "${entry.path}" (${err.message}). RODE "uv run main" E ABRA O SITE POR UM SERVIDOR (python3 -m http.server).`,
      'red'
    );
  }
}

/**
 * =========================================================================
 * 6. RELÓGIO REGRESSIVO EM TEMPO REAL (ATUALIZADO A CADA 1 SEGUNDO)
 * =========================================================================
 */
function updateCountdownClock() {
  if (!state.model || !state.model.diaXDate) return;

  const now = new Date();
  const target = state.model.diaXDate;
  let diff = target.getTime() - now.getTime();

  if (!isFinite(state.model.tCrit) || diff <= 0) {
    document.getElementById('clock-years').textContent = '00';
    document.getElementById('clock-days').textContent = '000';
    document.getElementById('clock-hours').textContent = '00';
    document.getElementById('clock-minutes').textContent = '00';
    document.getElementById('clock-seconds').textContent = '00';
    state.remainingText = '00 anos e 000 dias';
    return;
  }

  const secMs = 1000;
  const minMs = 60 * secMs;
  const hourMs = 60 * minMs;
  const dayMs = 24 * hourMs;
  const yearMs = 365.2425 * dayMs;

  const years = Math.floor(diff / yearMs);
  diff -= years * yearMs;

  const days = Math.floor(diff / dayMs);
  diff -= days * dayMs;

  const hours = Math.floor(diff / hourMs);
  diff -= hours * hourMs;

  const minutes = Math.floor(diff / minMs);
  diff -= minutes * minMs;

  const seconds = Math.floor(diff / secMs);

  document.getElementById('clock-years').textContent = String(years).padStart(2, '0');
  document.getElementById('clock-days').textContent = String(days).padStart(3, '0');
  document.getElementById('clock-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('clock-minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('clock-seconds').textContent = String(seconds).padStart(2, '0');

  const summary = `${years} anos e ${days} dias`;
  if (state.remainingText !== summary) {
    state.remainingText = summary;
    renderManifesto();
  }
}

// A calota ativa usa os controles do laboratório; a outra usa o limiar padrão
function renderCharts() {
  for (const e of DATA_FOLDER_CATALOG) {
    const ativa = e.id === state.datasetId;
    const limite = ativa ? state.criticalLimit : e.criticalLimit;
    const m = ativa
      ? state.model
      : buildModel(state.rowsPorCalota[e.id], state.resumo[e.id][state.modelo], state.modelo, limite);
    desenharCalota(e.id, m, {
      limite,
      nome: ativa ? state.variableName : e.variableName,
      unit: ativa ? state.unit : e.unit
    });
  }
}

/**
 * =========================================================================
 * 9. TABELA EXPANSÍVEL DO CSV & MANIFESTO COM INTERPOLAÇÃO DINÂMICA
 * =========================================================================
 */
function renderCSVTable() {
  const m = state.model;
  if (!m) return;

  let list = m.series;
  if (state.tableFilter === 'observed') list = list.filter(r => !r.isProjection);
  if (state.tableFilter === 'projected') list = list.filter(r => r.isProjection);

  document.getElementById('table-row-counter').textContent = `${list.length} linhas`;

  const tbody = document.getElementById('csv-table-body');
  tbody.innerHTML = list
    .map(r => {
      const exceeded = m.isDecreasing
        ? r.estimado <= state.criticalLimit
        : r.estimado >= state.criticalLimit;
      const obsText = r.observado !== null ? formatValue(r.observado) : '—';
      const resText = r.residuo !== null ? `${r.residuo >= 0 ? '+' : ''}${formatValue(r.residuo)}` : '—';
      const badge = exceeded
        ? `<span class="px-2 py-0.5 bg-starRed text-cardpaper font-bold text-[10px] border border-ink">COLAPSO (${m.isDecreasing ? '&le;' : '&ge;'} LIMIAR)</span>`
        : r.isProjection
        ? `<span class="px-2 py-0.5 bg-goldYellow text-ink font-bold text-[10px] border border-ink">PROJEÇÃO MMQ</span>`
        : `<span class="px-2 py-0.5 bg-forestGreen text-cardpaper font-bold text-[10px] border border-ink">OBSERVADO</span>`;

      return `
        <tr class="${exceeded ? 'bg-posterRed/15' : 'hover:bg-goldYellow/20'}">
          <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-ink">${r.ano.toFixed(2)}</td>
          <td class="py-2.5 px-4 border-r border-ink/20 text-ink/80">${r.data}</td>
          <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-ink">${obsText}</td>
          <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-posterRed">${formatValue(r.estimado)}</td>
          <td class="py-2.5 px-4 border-r border-ink/20 text-ink/85">${resText}</td>
          <td class="py-2.5 px-4">${badge}</td>
        </tr>
      `;
    })
    .join('');
}

function interpolateManifestoText(rawTemplate) {
  const m = state.model;
  const escaped = rawTemplate
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const rateFormatted = `${m.annualRate >= 0 ? '+' : ''}${formatValue(m.annualRate)} ${state.unit}/ano`;

  // Perda = módulo da taxa quando a massa cai ("perdemos 255,45 Gt/ano")
  const lossFormatted = m.annualRate <= 0
    ? `${formatValue(-m.annualRate)} ${state.unit}/ano`
    : rateFormatted;
  const calota = DATA_FOLDER_CATALOG.find(e => e.id === state.datasetId).calota;

  return escaped
    .replace(
      /\{PERDA_ANUAL\}/g,
      `<strong class="text-starRed font-mono font-bold">${lossFormatted}</strong>`
    )
    .replace(
      /\{CALOTA_CRITICA\}/g,
      `<strong class="underline decoration-posterRed decoration-2 font-bold">${calota}</strong>`
    )
    .replace(
      /\{DIA_X\}/g,
      `<strong class="bg-posterRed text-cardpaper px-1.5 py-0.5 font-mono font-bold border border-ink">${isFinite(m.tCrit) ? m.diaXText : 'DATA NÃO ALCANÇADA PELO MODELO'}</strong>`
    )
    .replace(
      /\{LIMITE\}/g,
      `<strong class="bg-goldYellow text-ink px-1.5 py-0.5 font-mono font-bold border border-ink">${thresholdText()}</strong>`
    )
    .replace(
      /\{VARIAVEL\}/g,
      `<strong class="underline decoration-posterRed decoration-2 font-bold">${state.variableName} (${state.unit})</strong>`
    )
    .replace(
      /\{TAXA_ANUAL\}/g,
      `<strong class="text-starRed font-mono font-bold">${rateFormatted}</strong>`
    )
    .replace(
      /\{TEMPO_RESTANTE\}/g,
      `<strong class="text-starRed font-mono font-bold">${state.remainingText}</strong>`
    )
    .replace(
      /\{R2\}/g,
      `<strong class="text-forestGreen font-mono font-bold">R² = ${m.r2.toFixed(4)}</strong>`
    );
}

function renderManifesto() {
  const man = state.manifesto;
  document.getElementById('header-institution-badge').textContent = man.institution;
  document.getElementById('manifesto-institution-display').textContent = man.institution;
  document.getElementById('manifesto-team-display').textContent = man.team;
  document.getElementById('footer-institution').textContent = man.institution;
  document.getElementById('footer-team').textContent = man.team;

  document.getElementById('manifesto-title-1').textContent = man.title1;
  document.getElementById('manifesto-title-2').textContent = man.title2;
  document.getElementById('manifesto-title-3').textContent = man.title3;

  document.getElementById('manifesto-body-1').innerHTML = interpolateManifestoText(man.body1);
  document.getElementById('manifesto-body-2').innerHTML = interpolateManifestoText(man.body2);
  document.getElementById('manifesto-body-3').innerHTML = interpolateManifestoText(man.body3);
}

/**
 * =========================================================================
 * 10. ATUALIZAÇÃO GLOBAL DA INTERFACE
 * =========================================================================
 */
function syncSliderRange() {
  const obs = state.rows.filter(r => r.real !== null).map(r => r.real);
  const minObs = obs.length ? Math.min(...obs) : 0;
  const maxObs = obs.length ? Math.max(...obs) : 10;
  const caindo = obs.length > 1 && obs[obs.length - 1] < obs[0];

  // Deixa espaço para arrastar o limiar além das medições, no sentido da tendência
  const lo = Math.min(minObs, state.criticalLimit);
  const hi = Math.max(maxObs, state.criticalLimit);
  const span = Math.max(hi - lo, 1);
  const sMin = caindo ? lo - span : lo;
  const sMax = caindo ? hi : hi + span;
  const step = span > 1000 ? 100 : span > 50 ? 1 : 0.01;
  const round = v => (step >= 1 ? Math.round(v / step) * step : Number(v.toFixed(2)));

  const slider = document.getElementById('threshold-range-input');
  slider.min = round(sMin);
  slider.max = round(sMax);
  slider.step = step;
  slider.value = state.criticalLimit;

  document.getElementById('range-min-label').textContent = `${formatValue(slider.min)} ${state.unit}`;
  document.getElementById('range-max-label').textContent = `${formatValue(slider.max)} ${state.unit}`;
  document.getElementById('threshold-unit-badge').textContent = state.unit;
}

function refreshAll() {
  const coef = state.resumo && state.resumo[state.datasetId] && state.resumo[state.datasetId][state.modelo];
  if (!state.rows.length || !coef) return;

  state.model = buildModel(state.rows, coef, state.modelo, state.criticalLimit);
  const m = state.model;

  document.getElementById('active-source-label').textContent =
    `FONTE ATIVA: ${state.sourceName} // MODELO ${modeloInfo(m.modelo).nome.toUpperCase()}`;
  document.getElementById('card-dia-x').textContent = m.diaXText;
  document.getElementById('card-variable').textContent = `${state.variableName} (${state.unit})`;
  document.getElementById('card-threshold').textContent = thresholdText();

  // Coeficientes vindos do Python (resumo.csv); c só existe na quadrática
  const rowC = document.getElementById('row-coef-c');
  document.getElementById('label-coef-a').textContent = `Coef. a (${modeloInfo(m.modelo).formula}):`;
  document.getElementById('val-coef-a').textContent = `${m.a >= 0 ? '+' : ''}${m.a.toPrecision(6)}`;
  document.getElementById('label-coef-b').textContent = 'Coef. b:';
  document.getElementById('val-coef-b').textContent = m.b.toPrecision(6);
  if (m.c !== null) {
    document.getElementById('val-coef-c').textContent = m.c.toPrecision(6);
    rowC.classList.remove('hidden');
    rowC.classList.add('flex');
  } else {
    rowC.classList.add('hidden');
    rowC.classList.remove('flex');
  }

  document.getElementById('val-annual-rate').textContent =
    `${m.annualRate >= 0 ? '+' : ''}${formatValue(m.annualRate)} ${state.unit}/ano`;
  document.getElementById('val-r2').textContent = `${m.r2.toFixed(4)} (${(m.r2 * 100).toFixed(2)}%)`;
  document.getElementById('val-ssr').textContent = formatValue(m.ssr);
  document.getElementById('val-rmse').textContent = formatValue(m.rmse);
  document.getElementById('val-tcrit').textContent = isFinite(m.tCrit) ? m.tCrit.toFixed(2) : 'N/A';

  updateCountdownClock();
  renderCharts();
  renderCSVTable();
  renderManifesto();
}

/**
 * =========================================================================
 * 11. TOASTS & DOWNLOAD DIRETO DOS CSVs DA PASTA /DATA
 * =========================================================================
 */
function showStampToast(msg, type = 'gold') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const styles = {
    red: 'bg-posterRed text-cardpaper border-ink',
    gold: 'bg-goldYellow text-ink border-ink',
    green: 'bg-forestGreen text-cardpaper border-ink'
  };
  toast.className = `pointer-events-auto border-3 ${styles[type] || styles.gold} press-shadow px-4 py-3 font-mono text-xs font-extrabold uppercase max-w-sm`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}

async function downloadCSVFromDataFolder(e) {
  e.preventDefault();
  try {
    const response = await fetch(state.activeFilePath, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = state.activeFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showStampToast(`DOWNLOAD DE "${state.activeFilePath}" INICIADO!`, 'green');
  } catch (err) {
    // Fallback caso o navegador bloqueie fetch em file://
    const m = state.model;
    const lines = ['ano,data,valor_observado,valor_mmq,limite_critico'];
    for (const r of m.series) {
      const obs = r.observado !== null ? r.observado.toFixed(4) : '';
      lines.push(`${r.ano},${r.data},${obs},${r.estimado.toFixed(4)},${state.criticalLimit.toFixed(2)}`);
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = state.activeFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showStampToast(`ARQUIVO "${state.activeFileName}" BAIXADO!`, 'green');
  }
}

/**
 * =========================================================================
 * 12. INICIALIZAÇÃO & EVENTOS
 * =========================================================================
 */
window.addEventListener('DOMContentLoaded', () => {
  renderDataFolderButtons();
  loadCSVFromDataFolder(DATA_FOLDER_CATALOG[0], false);
  setInterval(updateCountdownClock, 1000);

  // Recarregar arquivo atual da pasta /data (inclusive o resumo.csv)
  document.getElementById('btn-reset-dataset').addEventListener('click', () => {
    const currentEntry =
      DATA_FOLDER_CATALOG.find(item => item.fileName === state.activeFileName) ||
      DATA_FOLDER_CATALOG[0];
    state.resumo = null;
    loadCSVFromDataFolder(currentEntry, true);
  });

  // Baixar CSV direto da pasta /data
  document.getElementById('btn-download-sample').addEventListener('click', downloadCSVFromDataFolder);

  // Simulador de Limiar Crítico Sincronizado (Slider + Numeric Input)
  const numInput = document.getElementById('threshold-number-input');
  const rangeInput = document.getElementById('threshold-range-input');

  rangeInput.addEventListener('input', e => {
    const val = parseFloat(e.target.value);
    if (isFinite(val)) {
      state.criticalLimit = val;
      numInput.value = val;
      refreshAll();
    }
  });

  numInput.addEventListener('input', e => {
    const val = parseFloat(e.target.value);
    if (isFinite(val)) {
      state.criticalLimit = val;
      if (val < parseFloat(rangeInput.min)) rangeInput.min = val;
      if (val > parseFloat(rangeInput.max)) rangeInput.max = val;
      rangeInput.value = val;
      document.getElementById('range-min-label').textContent = `${rangeInput.min} ${state.unit}`;
      document.getElementById('range-max-label').textContent = `${rangeInput.max} ${state.unit}`;
      refreshAll();
    }
  });

  // Variável e Unidade editáveis ao vivo
  document.getElementById('variable-name-input').addEventListener('input', e => {
    state.variableName = e.target.value.trim() || 'Variável Climática';
    refreshAll();
  });

  document.getElementById('variable-unit-input').addEventListener('input', e => {
    state.unit = e.target.value.trim() || 'unid';
    syncSliderRange();
    refreshAll();
  });

  // Tabela de Inspeção do CSV (Abrir/Fechar & Filtros)
  const tablePanel = document.getElementById('csv-table-panel');
  const tableArrow = document.getElementById('table-toggle-arrow');
  document.getElementById('btn-toggle-csv-table').addEventListener('click', () => {
    const isHidden = tablePanel.classList.toggle('hidden');
    tableArrow.textContent = isHidden ? 'ABRIR ↓' : 'FECHAR ↑';
  });

  document.querySelectorAll('.table-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tableFilter = btn.dataset.filter;
      document.querySelectorAll('.table-filter-btn').forEach(b => {
        b.className =
          b.dataset.filter === state.tableFilter
            ? 'table-filter-btn px-3 py-1 bg-posterRed text-cardpaper border-2 border-ink uppercase cursor-pointer'
            : 'table-filter-btn px-3 py-1 bg-cardpaper text-ink border-2 border-ink uppercase cursor-pointer';
      });
      renderCSVTable();
    });
  });

  // Modal 1: Script Python MMQ
  const pyModal = document.getElementById('modal-python');
  const openPy = () => pyModal.classList.remove('hidden');
  const closePy = () => pyModal.classList.add('hidden');
  document.getElementById('btn-open-python').addEventListener('click', openPy);
  document.getElementById('btn-close-python').addEventListener('click', closePy);

  document.getElementById('btn-copy-python').addEventListener('click', () => {
    const code = document.getElementById('python-code-block').textContent;
    const ta = document.createElement('textarea');
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showStampToast('CÓDIGO PYTHON COPIADO PARA A ÁREA DE TRANSFERÊNCIA!', 'green');
    } catch (err) {
      showStampToast('NÃO FOI POSSÍVEL COPIAR AUTOMATICAMENTE.', 'red');
    }
    document.body.removeChild(ta);
  });

  // Modal 2: Editor de Manifesto e Equipe
  const manModal = document.getElementById('modal-manifesto');
  const openMan = () => {
    document.getElementById('edit-institution').value = state.manifesto.institution;
    document.getElementById('edit-team').value = state.manifesto.team;
    document.getElementById('edit-title-1').value = state.manifesto.title1;
    document.getElementById('edit-body-1').value = state.manifesto.body1;
    document.getElementById('edit-title-2').value = state.manifesto.title2;
    document.getElementById('edit-body-2').value = state.manifesto.body2;
    document.getElementById('edit-title-3').value = state.manifesto.title3;
    document.getElementById('edit-body-3').value = state.manifesto.body3;
    manModal.classList.remove('hidden');
  };
  const closeMan = () => manModal.classList.add('hidden');

  document.getElementById('btn-header-edit-manifesto')?.addEventListener('click', openMan);
  document.getElementById('btn-close-manifesto').addEventListener('click', closeMan);
  document.getElementById('btn-cancel-manifesto').addEventListener('click', closeMan);

  document.getElementById('btn-save-manifesto').addEventListener('click', () => {
    state.manifesto = {
      institution: document.getElementById('edit-institution').value.trim() || DEFAULT_MANIFESTO.institution,
      team: document.getElementById('edit-team').value.trim() || DEFAULT_MANIFESTO.team,
      title1: document.getElementById('edit-title-1').value.trim() || DEFAULT_MANIFESTO.title1,
      body1: document.getElementById('edit-body-1').value.trim() || DEFAULT_MANIFESTO.body1,
      title2: document.getElementById('edit-title-2').value.trim() || DEFAULT_MANIFESTO.title2,
      body2: document.getElementById('edit-body-2').value.trim() || DEFAULT_MANIFESTO.body2,
      title3: document.getElementById('edit-title-3').value.trim() || DEFAULT_MANIFESTO.title3,
      body3: document.getElementById('edit-body-3').value.trim() || DEFAULT_MANIFESTO.body3
    };
    saveManifesto(state.manifesto);
    renderManifesto();
    closeMan();
    showStampToast('MANIFESTO E EQUIPE SALVOS NO NAVEGADOR!', 'green');
  });

  document.getElementById('btn-reset-manifesto').addEventListener('click', () => {
    state.manifesto = { ...DEFAULT_MANIFESTO };
    saveManifesto(state.manifesto);
    openMan();
    renderManifesto();
    showStampToast('MANIFESTO PADRÃO RESTAURADO!', 'gold');
  });

  // Fechar modais com ESC
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closePy();
      closeMan();
    }
  });
});