// Gráficos complementares. Só lê os CSVs gerados por `uv run main`; não recalcula o MMQ.
const CALOTAS = { greenland: 'Groenlândia', antarctica: 'Antártica' };
// { linear: "Linear", ... } a partir da lista de mmq-comum.js
const NOMES = Object.fromEntries(MODELOS.map(m => [m.id, m.nome]));
const ANOS_TABELA = [2030, 2040, 2050, 2060, 2070];
const ANO_FINAL = 2070;

// Par vermelho/azul distinguível por daltônicos (vermelho/verde não é)
const INK = '#14110F';
const CORES_CALOTA = { greenland: '#D9381E', antarctica: '#1F5FA8' };
const CORES_PREVISAO = { linear: '#D9381E', quadratica: '#1F5FA8', logaritmica: INK };

const FONTE = { family: '"Space Mono", monospace', size: 11 };
const num = (v, casas = 0) =>
  Number(v).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

let dados = {};
let resumo = {};
let ativo = 'greenland';
let modelo = 'quadratica';

async function lerCalota(entry) {
  return parseDatasetCSV(await fetchText(entry.path));
}

function eixo(titulo, extra = {}) {
  return {
    grid: { color: 'rgba(20, 17, 15, 0.12)' },
    border: { color: INK },
    title: { display: !!titulo, text: titulo, color: INK, font: FONTE },
    ...extra,
    ticks: { color: INK, font: FONTE, maxRotation: 0, ...(extra.ticks || {}) }
  };
}

function opcoesLinha({ legenda = true, x = {}, y = {}, tituloY = 'Gt' } = {}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    interaction: { mode: 'nearest', axis: 'x', intersect: false },
    plugins: {
      legend: { display: legenda, labels: { color: INK, font: FONTE, boxHeight: 2 } },
      tooltip: {
        backgroundColor: INK,
        cornerRadius: 0,
        callbacks: {
          title: itens => (itens.length ? `Ano ${num(itens[0].parsed.x, 2).replace('.', '')}` : ''),
          label: c => `${c.dataset.label}: ${num(c.parsed.y)} Gt`
        }
      }
    },
    scales: {
      x: eixo('', { type: 'linear', ...x, ticks: { callback: v => String(Math.round(v)), ...(x.ticks || {}) } }),
      y: eixo(tituloY, { ...y, ticks: { callback: v => num(v), ...(y.ticks || {}) } })
    }
  };
}

const linha = (label, data, cor, extra = {}) => ({
  label, data, borderColor: cor, backgroundColor: cor, borderWidth: 2, pointRadius: 0, pointHoverRadius: 5, ...extra
});

const medidos = ds => dados[ds].filter(r => r.real !== null);
const pontos = (linhas, coluna) => linhas.map(r => ({ x: r.ano, y: r[coluna] }));

// Interrompe a linha onde não houve medição (ex.: troca do GRACE pelo GRACE-FO, 2017-2018)
const comLacunas = pts =>
  pts.flatMap((p, i) => (i && p.x - pts[i - 1].x > 0.5 ? [{ x: (p.x + pts[i - 1].x) / 2, y: null }, p] : [p]));

function graficoMedicoes() {
  desenharGrafico('chart-medicoes', {
    type: 'line',
    data: {
      datasets: Object.entries(CALOTAS).map(([ds, nome]) => linha(nome, comLacunas(pontos(medidos(ds), 'real')), CORES_CALOTA[ds]))
    },
    options: opcoesLinha({ x: { min: 2002, max: 2027 } })
  });
}

function graficoPaineis() {
  const obs = medidos(ativo);
  // Limites pela medição: a mesma escala em todos os painéis
  const ys = obs.flatMap(r => [r.real, ...Object.keys(NOMES).map(m => r[m])]);
  const passo = 2000;
  const y = { min: Math.floor(Math.min(...ys) / passo) * passo, max: Math.ceil(Math.max(...ys) / passo) * passo };

  document.getElementById('paineis').innerHTML = Object.entries(NOMES)
    .map(([m, nome]) => {
      const r2 = resumo[ativo][m].r2;
      return `<div><p class="font-mono text-xs font-bold text-ink mb-1">${nome} · R² = ${num(r2, 4)}</p>
        <div class="relative h-[210px]"><canvas id="painel-${m}" role="img" aria-label="Ajuste ${nome}"></canvas></div></div>`;
    })
    .join('');

  for (const [m, nome] of Object.entries(NOMES)) {
    desenharGrafico(`painel-${m}`, {
      type: 'line',
      data: {
        datasets: [
          linha(nome, pontos(obs, m), '#D9381E', { order: 1 }),
          linha('Medido', pontos(obs, 'real'), 'rgba(20, 17, 15, 0.45)', { showLine: false, pointRadius: 1.5, order: 2 })
        ]
      },
      options: opcoesLinha({ legenda: false, x: { min: 2002, max: 2027, ticks: { maxTicksLimit: 5 } }, y, tituloY: '' })
    });
  }
}

function graficoPrevisao() {
  const obs = medidos(ativo);
  const curva = dados[ativo].filter(r => r.ano <= ANO_FINAL);
  desenharGrafico('chart-previsao', {
    type: 'line',
    data: {
      datasets: [
        ...Object.entries(CORES_PREVISAO).map(([m, cor]) => linha(NOMES[m], pontos(curva, m), cor)),
        linha('Medido', pontos(obs, 'real'), 'rgba(20, 17, 15, 0.4)', { showLine: false, pointRadius: 1.5 })
      ]
    },
    options: opcoesLinha({ x: { min: 2002, max: ANO_FINAL } })
  });

  document.getElementById('prev-head').innerHTML =
    `<tr><th class="py-2 px-3 text-left">Ano</th>${Object.values(NOMES).map(n => `<th class="py-2 px-3">${n}</th>`).join('')}</tr>`;
  document.getElementById('prev-body').innerHTML = ANOS_TABELA.map(ano => {
    const r = dados[ativo].find(l => l.ano === ano && l.real === null);
    return `<tr><td class="py-2 px-3 text-left font-bold">${ano}</td>${Object.keys(NOMES)
      .map(m => `<td class="py-2 px-3">${num(r[m])}</td>`)
      .join('')}</tr>`;
  }).join('');
}

function graficoBarras(id, coluna, casas, unidade) {
  desenharGrafico(id, {
    type: 'bar',
    data: {
      labels: Object.values(NOMES),
      datasets: Object.entries(CALOTAS).map(([ds, nome]) => ({
        label: nome,
        data: Object.keys(NOMES).map(m => resumo[ds][m][coluna]),
        backgroundColor: CORES_CALOTA[ds],
        borderColor: '#FBF8F1',
        borderWidth: 1
      }))
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', axis: 'y', intersect: false },
      plugins: {
        legend: { labels: { color: INK, font: FONTE, boxWidth: 12 } },
        tooltip: {
          backgroundColor: INK,
          cornerRadius: 0,
          callbacks: { label: c => `${c.dataset.label}: ${num(c.parsed.x, casas)}${unidade}` }
        }
      },
      scales: {
        x: eixo('', { ticks: { callback: v => num(v, coluna === 'r2' ? 1 : 0) } }),
        y: eixo('', { grid: { display: false } })
      }
    }
  });
}

// Os mesmos 4 gráficos da página principal, com o modelo escolhido
function atualizarModelo() {
  const seletor = document.getElementById('seletor-modelo');
  seletor.innerHTML = MODELOS.map(m => {
    const on = m.id === modelo;
    return `<button type="button" data-modelo="${m.id}" aria-pressed="${on}" class="stamp-btn py-2 px-2.5 ${on ? 'bg-posterRed text-cardpaper' : 'bg-cardpaper text-ink'} font-mono text-xs font-bold uppercase cursor-pointer text-left">
      ${m.nome}${m.id === 'quadratica' ? ' ★' : ''}
      <span class="block text-[10px] font-normal normal-case mt-0.5">${m.formula}</span>
    </button>`;
  }).join('');
  seletor.querySelectorAll('[data-modelo]').forEach(b =>
    b.addEventListener('click', () => {
      modelo = b.dataset.modelo;
      atualizarModelo();
    })
  );

  for (const e of DATA_FOLDER_CATALOG) {
    const m = buildModel(dados[e.id], resumo[e.id][modelo], modelo, e.criticalLimit);
    desenharCalota(e.id, m, { limite: e.criticalLimit, nome: e.variableName, unit: e.unit });
  }
}

function atualizarCalota() {
  document.querySelectorAll('[data-ds]').forEach(b => {
    const on = b.dataset.ds === ativo;
    b.classList.toggle('bg-posterRed', on);
    b.classList.toggle('text-cardpaper', on);
    b.classList.toggle('bg-cardpaper', !on);
    b.setAttribute('aria-pressed', on);
  });
  graficoPaineis();
  graficoPrevisao();
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    const series = await Promise.all(DATA_FOLDER_CATALOG.map(lerCalota));
    DATA_FOLDER_CATALOG.forEach((e, i) => (dados[e.id] = series[i]));
    resumo = parseResumoCSV(await fetchText(RESUMO_PATH));
  } catch (err) {
    const el = document.getElementById('erro');
    el.textContent = `Não foi possível ler os dados (${err.message}). Rode "uv run main" e abra o site por um servidor (python3 -m http.server).`;
    el.classList.remove('hidden');
    return;
  }
  document.querySelectorAll('[data-ds]').forEach(b =>
    b.addEventListener('click', () => {
      ativo = b.dataset.ds;
      atualizarCalota();
    })
  );
  atualizarModelo();
  graficoMedicoes();
  atualizarCalota();
  graficoBarras('chart-r2', 'r2', 4, '');
  graficoBarras('chart-erro', 'erroMedio', 1, ' Gt');
});
