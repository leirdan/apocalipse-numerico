/* Código comum à página principal (app.js) e à página de apoio (graficos.js). */

/**
 * =========================================================================
 * 1. DATASETS GERADOS PELO PYTHON (site-manifesto/data)
 * =========================================================================
 */
const RESUMO_PATH = './data/resumo.csv';

// ~362 Gt de gelo derretido elevam o nível médio do mar em 1 mm
const GT_POR_MM_NIVEL_MAR = 362;

// Limiares do "Dia X" (valores PROVISÓRIOS: a equipe define os finais).
// Precisam ficar acima do mínimo da quadrática, senão a curva nunca os atinge:
// Groenlândia ≈ -8.566 Gt (2055), Antártica ≈ -4.600 Gt (2064).
const LIMIAR_GROENLANDIA_GT = -7240; // ≈ 2 cm no nível do mar
const LIMIAR_ANTARTICA_GT = -3620; // ≈ 1 cm no nível do mar

const DATA_FOLDER_CATALOG = [
  {
    id: 'greenland',
    fileName: 'greenland.csv',
    path: './data/greenland.csv',
    label: 'greenland.csv',
    calota: 'Groenlândia',
    variableName: 'Variação de massa da Groenlândia',
    unit: 'Gt',
    criticalLimit: LIMIAR_GROENLANDIA_GT
  },
  {
    id: 'antarctica',
    fileName: 'antarctica.csv',
    path: './data/antarctica.csv',
    label: 'antarctica.csv',
    calota: 'Antártica',
    variableName: 'Variação de massa da Antártica',
    unit: 'Gt',
    criticalLimit: LIMIAR_ANTARTICA_GT
  }
];

const MODELOS = [
  { id: 'linear', nome: 'Linear', formula: 'y = a·t + b' },
  { id: 'logaritmica', nome: 'Logarítmica', formula: 'y = a·ln(t) + b' },
  { id: 'quadratica', nome: 'Quadrática', formula: 'y = a·t² + b·t + c' },
  { id: 'exponencial', nome: 'Exponencial', formula: 'y = −b·eᵃᵗ' },
  { id: 'potencia', nome: 'Potência', formula: 'y = −b·tᵃ' },
  { id: 'geometrica', nome: 'Geométrica', formula: 'y = −b·aᵗ' }
];

/**
 * =========================================================================
 * 4. MONTAGEM DO MODELO A PARTIR DO CSV (SEM RECALCULAR O MMQ) & DATAS
 * =========================================================================
 */
function decimalYearToDate(decYear) {
  if (!isFinite(decYear)) return new Date(Date.UTC(2099, 11, 31));
  const clamped = Math.max(1900, Math.min(2400, decYear));
  const y = Math.floor(clamped);
  const frac = clamped - y;
  const start = Date.UTC(y, 0, 1, 0, 0, 0);
  const end = Date.UTC(y + 1, 0, 1, 0, 0, 0);
  return new Date(start + frac * (end - start));
}

function decimalYearToMonthLabel(decYear) {
  const dt = decimalYearToDate(decYear);
  return `${String(dt.getUTCMonth() + 1).padStart(2, '0')}/${dt.getUTCFullYear()}`;
}

function formatDateLongPtBR(dt) {
  if (!(dt instanceof Date) || isNaN(dt.getTime())) return 'DATA INDETERMINADA';
  const meses = [
    'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
    'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
  ];
  const day = String(dt.getUTCDate()).padStart(2, '0');
  const month = meses[dt.getUTCMonth()];
  const year = dt.getUTCFullYear();
  return `${day} DE ${month} DE ${year}`;
}

function formatValue(v) {
  return Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Converte perda de gelo (Gt) em aumento do nível médio do mar
function seaLevelText(gt) {
  const mm = Math.abs(gt) / GT_POR_MM_NIVEL_MAR;
  const fmt = v => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  return mm >= 10 ? `≈ ${fmt(mm / 10)} cm no nível do mar` : `≈ ${fmt(mm)} mm no nível do mar`;
}

function limiteTexto(limite, unit) {
  const base = `${formatValue(limite)} ${unit}`;
  return unit === 'Gt' ? `${base} (${seaLevelText(limite)})` : base;
}

function modeloInfo(id) {
  return MODELOS.find(m => m.id === id) || MODELOS[0];
}

/**
 * Monta a série do modelo escolhido com os valores que vieram do Python:
 * observado (coluna "real"), estimado (coluna do modelo) e resíduo.
 * O Dia X é o primeiro ponto em que a curva estimada passa do limiar
 * (interpolação linear entre duas linhas vizinhas do CSV).
 */
function buildModel(rows, coef, modeloId, criticalLimit) {
  const pts = rows
    .filter(r => r.ano !== null && r[modeloId] !== null)
    .map(r => ({ t: r.ano, observado: r.real, estimado: r[modeloId] }))
    .sort((p, q) => p.t - q.t);

  const obs = pts.filter(p => p.observado !== null);
  const nObs = obs.length;
  const tMinObs = obs[0].t;
  const tMaxObs = obs[nObs - 1].t;
  const lastT = pts[pts.length - 1].t;

  // g(t) entre duas linhas do CSV (só para desenhar/ler a curva, sem refazer o ajuste)
  const evalFn = t => {
    if (t <= pts[0].t) return pts[0].estimado;
    for (let i = 1; i < pts.length; i++) {
      if (t <= pts[i].t) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        return p0.estimado + ((t - p0.t) / (p1.t - p0.t)) * (p1.estimado - p0.estimado);
      }
    }
    return pts[pts.length - 1].estimado;
  };

  const isDecreasing = evalFn(tMaxObs) < evalFn(tMinObs);
  const passou = y => (isDecreasing ? y <= criticalLimit : y >= criticalLimit);

  let tCrit = NaN;
  for (let i = 0; i < pts.length; i++) {
    if (!passou(pts[i].estimado)) continue;
    if (i === 0) {
      tCrit = pts[0].t;
    } else {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      tCrit = p0.t + ((criticalLimit - p0.estimado) / (p1.estimado - p0.estimado)) * (p1.t - p0.t);
    }
    break;
  }

  // Variação estimada no último ano medido (Gt/ano)
  const annualRate = evalFn(tMaxObs) - evalFn(tMaxObs - 1);

  // Recorte do gráfico: até um pouco depois do Dia X (ou até 2100 se não cruzar)
  const endT = isFinite(tCrit)
    ? Math.min(lastT, Math.max(tMaxObs + 10, Math.ceil(tCrit) + 5))
    : Math.min(lastT, 2100);

  const series = pts
    .filter(p => p.t <= endT)
    .map(p => ({
      ano: p.t,
      t: p.t,
      data: decimalYearToMonthLabel(p.t),
      observado: p.observado,
      estimado: p.estimado,
      residuo: p.observado !== null ? p.observado - p.estimado : null,
      isProjection: p.observado === null
    }));

  const diaXDate = decimalYearToDate(tCrit);
  const diaXText = isFinite(tCrit)
    ? formatDateLongPtBR(diaXDate)
    : `SEM CRUZAMENTO ATÉ ${Math.floor(lastT)}`;

  return {
    modelo: modeloId,
    a: coef.a,
    b: coef.b,
    c: coef.c,
    anoBase: coef.anoBase,
    annualRate,
    isDecreasing,
    r2: coef.r2,
    ssr: coef.sqRes,
    rmse: Math.sqrt(coef.sqRes / nObs),
    nObs,
    tCrit,
    diaXDate,
    diaXText,
    evalFn,
    series
  };
}

/**
 * =========================================================================
 * 5. LEITURA DOS CSVs GERADOS PELO PYTHON (PASTA /DATA)
 * =========================================================================
 */
function parseNumber(val) {
  if (val === undefined || val === null) return null;
  const clean = String(val).trim();
  if (!clean || ['nan', 'null', 'na'].includes(clean.toLowerCase())) return null;
  const n = Number(clean);
  return isFinite(n) ? n : null;
}

function parseCSV(rawText) {
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0);
  const header = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const parts = line.split(',');
    const obj = {};
    header.forEach((h, i) => {
      obj[h] = parts[i] !== undefined ? parts[i].trim() : '';
    });
    return obj;
  });
}

// <dataset>.csv -> [{ ano, real, linear, logaritmica, quadratica, exponencial, potencia, geometrica }]
function parseDatasetCSV(rawText) {
  const rows = parseCSV(rawText)
    .map(r => {
      const row = { ano: parseNumber(r.ano), real: parseNumber(r.real) };
      for (const m of MODELOS) row[m.id] = parseNumber(r[m.id]);
      return row;
    })
    .filter(r => r.ano !== null);

  if (rows.filter(r => r.real !== null).length < 2) {
    throw new Error('o CSV precisa ter ao menos 2 medições');
  }
  return rows;
}

// resumo.csv -> { dataset: { modelo: { a, b, c, r2, sqRes, erroMedio, anoBase } } }
function parseResumoCSV(rawText) {
  const resumo = {};
  for (const r of parseCSV(rawText)) {
    resumo[r.dataset] = resumo[r.dataset] || {};
    resumo[r.dataset][r.modelo] = {
      a: parseNumber(r.a),
      b: parseNumber(r.b),
      c: parseNumber(r.c),
      r2: parseNumber(r.r2),
      sqRes: parseNumber(r.sq_res),
      erroMedio: parseNumber(r.erro_medio_abs),
      anoBase: parseNumber(r.ano_base)
    };
  }
  return resumo;
}

async function fetchText(path) {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

/**
 * =========================================================================
 * 7. PLUGIN CHART.JS: ALVO / ESTRELA SERIGRÁFICA NA INTERSEÇÃO DO DIA X
 * =========================================================================
 */
const criarPluginDiaX = (m, limite, unit) => ({
  id: 'serigraphyDiaXPlugin',
  afterDatasetsDraw(chart) {
    if (!m || !isFinite(m.tCrit)) return;

    const { ctx, chartArea, scales } = chart;
    const xScale = scales.x;
    const yScale = scales.y;
    if (!xScale || !yScale) return;

    const yLim = yScale.getPixelForValue(limite);
    const xCrit = xScale.getPixelForValue(m.tCrit);

    ctx.save();

    // 1. Linha Horizontal Tracejada do Limiar Crítico (#9E1115)
    if (yLim >= chartArea.top && yLim <= chartArea.bottom) {
      ctx.beginPath();
      ctx.setLineDash([10, 6]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#9E1115';
      ctx.moveTo(chartArea.left, yLim);
      ctx.lineTo(chartArea.right, yLim);
      ctx.stroke();
      ctx.setLineDash([]);

      const limLabel = `LIMIAR CRÍTICO: ${limiteTexto(limite, unit)}`;
      ctx.font = '800 11px "JetBrains Mono", monospace';
      const tw = ctx.measureText(limLabel).width + 16;
      const th = 22;
      const by = Math.max(chartArea.top + 6, yLim - th - 6);

      ctx.fillStyle = '#14110F';
      ctx.fillRect(chartArea.left + 11, by + 3, tw, th);
      ctx.fillStyle = '#9E1115';
      ctx.fillRect(chartArea.left + 8, by, tw, th);
      ctx.strokeStyle = '#14110F';
      ctx.lineWidth = 2;
      ctx.strokeRect(chartArea.left + 8, by, tw, th);

      ctx.fillStyle = '#FBF8F1';
      ctx.fillText(limLabel, chartArea.left + 16, by + 15);
    }

    // 2. Linha Vertical & Estrela/Alvo na Interseção do Dia X
    if (xCrit >= chartArea.left && xCrit <= chartArea.right) {
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#14110F';
      ctx.moveTo(xCrit, chartArea.top);
      ctx.lineTo(xCrit, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      if (yLim >= chartArea.top && yLim <= chartArea.bottom) {
        const spikes = 5;
        const outerR = 14;
        const innerR = 6;
        let rot = (Math.PI / 2) * 3;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(xCrit, yLim - outerR);
        for (let i = 0; i < spikes; i++) {
          ctx.lineTo(xCrit + Math.cos(rot) * outerR, yLim + Math.sin(rot) * outerR);
          rot += step;
          ctx.lineTo(xCrit + Math.cos(rot) * innerR, yLim + Math.sin(rot) * innerR);
          rot += step;
        }
        ctx.closePath();
        ctx.fillStyle = '#C9191E';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#14110F';
        ctx.stroke();

        const yr = m.diaXDate.getUTCFullYear();
        const badgeText = `★ DIA X: ${yr}`;
        ctx.font = '800 11px "JetBrains Mono", monospace';
        const bw = ctx.measureText(badgeText).width + 16;
        const bh = 24;
        let bx = xCrit - bw / 2;
        bx = Math.max(chartArea.left + 6, Math.min(chartArea.right - bw - 6, bx));
        const by = chartArea.top + 8;

        ctx.fillStyle = '#14110F';
        ctx.fillRect(bx + 3, by + 3, bw, bh);
        ctx.fillStyle = '#F4C414';
        ctx.fillRect(bx, by, bw, bh);
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#14110F';
        ctx.strokeRect(bx, by, bw, bh);

        ctx.fillStyle = '#14110F';
        ctx.fillText(badgeText, bx + 8, by + 16);
      }
    }

    ctx.restore();
  }
});

const graficosAtivos = {};

function desenharGrafico(canvasId, config) {
  if (graficosAtivos[canvasId]) graficosAtivos[canvasId].destroy();
  graficosAtivos[canvasId] = new Chart(document.getElementById(canvasId), config);
}

/**
 * =========================================================================
 * 8. RENDERIZAÇÃO DOS GRÁFICOS (CHART.JS)
 * =========================================================================
 */
// Trajetória: medições + curva do modelo + limiar + estrela no Dia X
function desenharTrajetoria(canvasId, m, { limite, nome, unit }) {

  const obsPoints = m.series
    .filter(r => r.observado !== null)
    .map(r => ({ x: r.t, y: r.observado }));

  // Curva = valores estimados que vieram do CSV (medições + previsão)
  const mmqCurve = m.series.map(r => ({ x: r.t, y: r.estimado }));

  const allY = [...obsPoints.map(p => p.y), ...mmqCurve.map(p => p.y), limite];
  const yMin = Math.min(...allY);
  const yMax = Math.max(...allY);
  const pad = (yMax - yMin) * 0.15 || 1;

  desenharGrafico(canvasId, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: `Observado (${unit})`,
          data: obsPoints,
          showLine: true,
          borderColor: 'rgba(20, 17, 15, 0.35)',
          borderWidth: 1.5,
          backgroundColor: '#14110F',
          pointStyle: 'rect',
          pointRadius: 2,
          pointHoverRadius: 5,
          order: 2
        },
        {
          label: `Curva MMQ ${modeloInfo(m.modelo).nome} (${unit})`,
          data: mmqCurve,
          showLine: true,
          borderColor: '#D9381E',
          borderWidth: 3.5,
          backgroundColor: '#D9381E',
          pointRadius: 0,
          pointHoverRadius: 5,
          tension: 0,
          order: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'nearest', axis: 'x', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#14110F',
          borderColor: '#F4C414',
          borderWidth: 2,
          cornerRadius: 0,
          titleColor: '#F4C414',
          bodyColor: '#FBF8F1',
          titleFont: { family: '"JetBrains Mono", monospace', size: 12, weight: 'bold' },
          bodyFont: { family: '"JetBrains Mono", monospace', size: 11 },
          callbacks: {
            title(items) {
              if (!items.length) return '';
              const x = items[0].parsed.x;
              return `ANO: ${Math.floor(x)} (${x.toFixed(2)})`;
            },
            label(ctx) {
              return `${ctx.dataset.label}: ${formatValue(ctx.parsed.y)}`;
            }
          }
        }
      },
      scales: {
        x: {
          type: 'linear',
          grid: { color: 'rgba(20, 17, 15, 0.14)' },
          border: { color: '#14110F', width: 2 },
          ticks: {
            color: '#14110F',
            font: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' },
            callback: v => Math.round(v)
          },
          title: {
            display: true,
            text: 'SÉRIE TEMPORAL (ANOS)',
            color: '#14110F',
            font: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' }
          }
        },
        y: {
          min: yMin - pad,
          max: yMax + pad,
          grid: { color: 'rgba(20, 17, 15, 0.14)' },
          border: { color: '#14110F', width: 2 },
          ticks: {
            color: '#14110F',
            font: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' },
            callback: v => Number(v).toLocaleString('pt-BR', { maximumFractionDigits: Math.abs(v) >= 100 ? 0 : 2 })
          },
          title: {
            display: true,
            text: `${nome.toUpperCase()} (${unit})`,
            color: '#14110F',
            font: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' }
          }
        }
      }
    },
    plugins: [criarPluginDiaX(m, limite, unit)]
  });
}

// Erro do modelo em cada medição (resíduo e = y - ŷ)
function desenharResiduos(canvasId, m, unit) {
  const resRows = m.series.filter(r => r.residuo !== null);
  desenharGrafico(canvasId, {
    type: 'bar',
    data: {
      labels: resRows.map(r => r.data),
      datasets: [
        {
          label: `Resíduo eᵢ (${unit})`,
          data: resRows.map(r => r.residuo),
          backgroundColor: resRows.map(r => (r.residuo >= 0 ? '#D9381E' : '#1D6F3D')),
          borderColor: '#14110F',
          borderWidth: resRows.length > 60 ? 0 : 1.5 // com muitas barras a borda esconde a cor
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#14110F',
          borderColor: '#D9381E',
          borderWidth: 2,
          cornerRadius: 0,
          titleColor: '#F4C414',
          bodyColor: '#FBF8F1',
          titleFont: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' },
          bodyFont: { family: '"JetBrains Mono", monospace', size: 11 },
          callbacks: {
            label(ctx) {
              const v = ctx.parsed.y;
              return `eᵢ = ${v >= 0 ? '+' : ''}${formatValue(v)} ${unit}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#14110F', width: 2 },
          ticks: {
            color: '#14110F',
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 12,
            font: { family: '"JetBrains Mono", monospace', size: 10, weight: 'bold' }
          }
        },
        y: {
          grid: { color: 'rgba(20, 17, 15, 0.14)' },
          border: { color: '#14110F', width: 2 },
          ticks: {
            color: '#14110F',
            font: { family: '"JetBrains Mono", monospace', size: 10, weight: 'bold' }
          }
        }
      }
    }
  });
}

function textoSomaResiduos(m, unit) {
  const soma = m.series.reduce((acc, p) => acc + (p.residuo !== null ? p.residuo : 0), 0);
  return `Σ eᵢ ≈ ${formatValue(Math.abs(soma) < 0.005 ? 0 : soma)} ${unit}`;
}

// Os 2 gráficos (trajetória e erro) de uma calota; chamada para as duas, dá os 4 gráficos
function desenharCalota(id, m, opcoes) {
  desenharTrajetoria(`trajetoria-${id}`, m, opcoes);
  desenharResiduos(`residuos-${id}`, m, opcoes.unit);
  document.getElementById(`soma-residuos-${id}`).textContent = textoSomaResiduos(m, opcoes.unit);
}
