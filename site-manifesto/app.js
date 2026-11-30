/**
     * =========================================================================
     * 1. CATÁLOGO DA PASTA /DATA E FALLBACK EMBUTIDO
     * =========================================================================
     */
    const DATA_FOLDER_CATALOG = [
      {
        id: 'mmq_calotas_polares',
        fileName: 'mmq_calotas_polares.csv',
        path: './data/mmq_calotas_polares.csv',
        label: 'mmq_calotas_polares.csv',
        variableName: 'Extensão Mínima do Gelo Marinho Ártico',
        unit: 'milhões de km²',
        criticalLimit: 1.00
      }
    ];

    const DEFAULT_POLAR_DATA = {
      fileName: 'mmq_calotas_polares.csv',
      path: './data/mmq_calotas_polares.csv',
      sourceName: './data/mmq_calotas_polares.csv // LIMIAR 1.00 MILHÕES DE KM²',
      variableName: 'Extensão Mínima do Gelo Marinho Ártico',
      unit: 'milhões de km²',
      criticalLimit: 1.00,
      rows: [
        { ano: 1980, data: '1980-09-15', observado: 7.67 },
        { ano: 1981, data: '1981-09-15', observado: 7.14 },
        { ano: 1982, data: '1982-09-15', observado: 7.30 },
        { ano: 1983, data: '1983-09-15', observado: 7.39 },
        { ano: 1984, data: '1984-09-15', observado: 6.81 },
        { ano: 1985, data: '1985-09-15', observado: 6.70 },
        { ano: 1986, data: '1986-09-15', observado: 7.41 },
        { ano: 1987, data: '1987-09-15', observado: 7.28 },
        { ano: 1988, data: '1988-09-15', observado: 7.37 },
        { ano: 1989, data: '1989-09-15', observado: 7.01 },
        { ano: 1990, data: '1990-09-15', observado: 6.14 },
        { ano: 1991, data: '1991-09-15', observado: 6.47 },
        { ano: 1992, data: '1992-09-15', observado: 7.47 },
        { ano: 1993, data: '1993-09-15', observado: 6.40 },
        { ano: 1994, data: '1994-09-15', observado: 7.14 },
        { ano: 1995, data: '1995-09-15', observado: 6.08 },
        { ano: 1996, data: '1996-09-15', observado: 7.58 },
        { ano: 1997, data: '1997-09-15', observado: 6.69 },
        { ano: 1998, data: '1998-09-15', observado: 6.54 },
        { ano: 1999, data: '1999-09-15', observado: 6.12 },
        { ano: 2000, data: '2000-09-15', observado: 6.25 },
        { ano: 2001, data: '2001-09-15', observado: 6.73 },
        { ano: 2002, data: '2002-09-15', observado: 5.83 },
        { ano: 2003, data: '2003-09-15', observado: 6.12 },
        { ano: 2004, data: '2004-09-15', observado: 5.98 },
        { ano: 2005, data: '2005-09-15', observado: 5.50 },
        { ano: 2006, data: '2006-09-15', observado: 5.86 },
        { ano: 2007, data: '2007-09-15', observado: 4.27 },
        { ano: 2008, data: '2008-09-15', observado: 4.69 },
        { ano: 2009, data: '2009-09-15', observado: 5.26 },
        { ano: 2010, data: '2010-09-15', observado: 4.87 },
        { ano: 2011, data: '2011-09-15', observado: 4.56 },
        { ano: 2012, data: '2012-09-15', observado: 3.57 },
        { ano: 2013, data: '2013-09-15', observado: 5.21 },
        { ano: 2014, data: '2014-09-15', observado: 5.22 },
        { ano: 2015, data: '2015-09-15', observado: 4.62 },
        { ano: 2016, data: '2016-09-15', observado: 4.53 },
        { ano: 2017, data: '2017-09-15', observado: 4.82 },
        { ano: 2018, data: '2018-09-15', observado: 4.79 },
        { ano: 2019, data: '2019-09-15', observado: 4.36 },
        { ano: 2020, data: '2020-09-15', observado: 4.00 },
        { ano: 2021, data: '2021-09-15', observado: 4.92 },
        { ano: 2022, data: '2022-09-15', observado: 4.87 },
        { ano: 2023, data: '2023-09-15', observado: 4.37 },
        { ano: 2024, data: '2024-09-15', observado: 4.28 },
        { ano: 2025, data: '2025-09-15', observado: 4.31 },
        { ano: 2026, data: '2026-09-15', observado: 4.25 }
      ]
    };

    /**
     * =========================================================================
     * 2. MANIFESTO PADRÃO — DERRETIMENTO DAS CALOTAS POLARES (3 EIXOS)
     * =========================================================================
     */
    const DEFAULT_MANIFESTO = {
      institution: 'UFRN • DIMAp',
      team: 'Integrante 1, Integrante 2, Integrante 3, Integrante 4 e Integrante 5',
      title1: '01 // O APOCALIPSE NUMÉRICO JÁ CHEGOU',
      body1: 'Estamos em um apocalipse numérico. Já se foi o tempo de apenas diminuir as emissões de carbono para nos mantermos: devido à displicência global com o meio ambiente — em especial do capitalismo de primeiro mundo — já sofremos com o futuro que nos foi alertado décadas atrás. Todo ano é o ano mais quente dos últimos 200 anos, sempre prestes a ser superado pelo próximo. Em vez de focar nossos esforços enquanto humanidade para descarbonizar o mundo, temos Elon Musk inventando carros que dão mortal e centenas de datacenters sendo construídos para alimentar a bolha da IA. Mais uma vez, é mais fácil vislumbrar o fim do mundo do que o fim do capitalismo. A natureza sempre deu seus sinais, os dados também — e agora temos que lidar com o super El Niño, mais uma prova do nosso fracasso.',
      title2: '02 // A MASSA POLAR ESTÁ DIMINUINDO',
      body2: 'Esse fracasso não é abstrato; ele aparece direto nos registros de perda de massa da Antártica e da Groenlândia. Não estamos falando apenas de gelo flutuante recuando, mas de bilhões de toneladas de gelo continental derretendo e sendo despejadas nos oceanos ano após ano. A série histórica conta essa história sem margem para negacionismo: perdemos {TAXA_ANUAL} e, se tudo continuar como está, a previsão científica nos leva ao limiar crítico de {LIMITE} em {DIA_X}. Cada um bilhão de tonelada perdida nos polos significa elevação do nível do mar, erosão costeira e eventos extremos que atingem primeiro as populações vulneráveis e as periferias litorâneas do Sul Global.',
      title3: '03 // A TRANSIÇÃO ENERGÉTICA PASSA PELA LUTA DE CLASSES',
      body3: 'O cenário é crítico, mas não estamos condenados a assistir de braços cruzados ao relógio zerar. Não estamos mais no ponto de evitar que a crise chegue — ela já está aqui, e nossa tarefa agora é lutar para reverter essa trajetória. Essa virada exige encarar a raiz do problema: a transição energética e a sobrevivência ambiental são inseparáveis da luta de classes. Enquanto os donos dos meios de produção ditarem o ritmo da economia, qualquer avanço tecnológico será capturado para gerar mais lucro, e não para salvar o planeta. Enfraquecer o poder do capital e arrancar as decisões estratégicas das mãos dos poluidores é o que abre espaço real para políticas que priorizem a preservação da vida acima do mercado. Portanto, organize-se.'
    };

    const STORAGE_KEY = 'boletim_climatico_mmq_degelo_polar_v1';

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
      activeFileName: DEFAULT_POLAR_DATA.fileName,
      activeFilePath: DEFAULT_POLAR_DATA.path,
      sourceName: DEFAULT_POLAR_DATA.sourceName,
      variableName: DEFAULT_POLAR_DATA.variableName,
      unit: DEFAULT_POLAR_DATA.unit,
      criticalLimit: DEFAULT_POLAR_DATA.criticalLimit,
      degree: 1, // 1 = Linear, 2 = Quadrático
      rawRows: DEFAULT_POLAR_DATA.rows.map(r => ({ ...r, mmqProvided: null })),
      model: null,
      tableFilter: 'all',
      remainingText: '00 anos e 000 dias',
      manifesto: loadManifesto(),
      charts: {
        main: null,
        residuals: null
      }
    };

    /**
     * =========================================================================
     * 4. MOTOR MATEMÁTICO MMQ (SISTEMA NORMAL GRAU 1 E GRAU 2) & DATAS
     * =========================================================================
     */
    function toDecimalYear(anoVal, dateStr) {
      if (dateStr && typeof dateStr === 'string') {
        const s = dateStr.trim();
        let dt = null;
        if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
          const [y, m, d] = s.split('-').map(Number);
          dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
        } else if (/^\d{2}\/\d{2}\/\d{4}/.test(s)) {
          const [d, m, y] = s.split('/').map(Number);
          dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
        }
        if (dt && !isNaN(dt.getTime())) {
          const y = dt.getUTCFullYear();
          const start = Date.UTC(y, 0, 1);
          const end = Date.UTC(y + 1, 0, 1);
          return y + (dt.getTime() - start) / (end - start);
        }
      }
      const n = parseFloat(anoVal);
      return isFinite(n) ? n : NaN;
    }

    function decimalYearToDate(decYear) {
      if (!isFinite(decYear)) return new Date(Date.UTC(2099, 11, 31));
      const clamped = Math.max(1900, Math.min(2400, decYear));
      const y = Math.floor(clamped);
      const frac = clamped - y;
      const start = Date.UTC(y, 0, 1, 0, 0, 0);
      const end = Date.UTC(y + 1, 0, 1, 0, 0, 0);
      return new Date(start + frac * (end - start));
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

    function solveSystem3x3(M, rhs) {
      const A = M.map((row, i) => [...row, rhs[i]]);
      for (let col = 0; col < 3; col++) {
        let maxR = col;
        for (let r = col + 1; r < 3; r++) {
          if (Math.abs(A[r][col]) > Math.abs(A[maxR][col])) maxR = r;
        }
        [A[col], A[maxR]] = [A[maxR], A[col]];
        if (Math.abs(A[col][col]) < 1e-14) return [0, 0, 0];

        for (let r = col + 1; r < 3; r++) {
          const f = A[r][col] / A[col][col];
          for (let k = col; k <= 3; k++) A[r][k] -= f * A[col][k];
        }
      }
      const x = [0, 0, 0];
      for (let i = 2; i >= 0; i--) {
        let sum = A[i][3];
        for (let j = i + 1; j < 3; j++) sum -= A[i][j] * x[j];
        x[i] = sum / A[i][i];
      }
      return x;
    }

    function computeMMQ(rows, criticalLimit, degree) {
      const obsPoints = rows
        .map(r => ({ ...r, t: toDecimalYear(r.ano, r.data) }))
        .filter(r => isFinite(r.t) && r.observado !== null && isFinite(r.observado));

      const n = obsPoints.length;
      const tMean = n > 0 ? obsPoints.reduce((acc, p) => acc + p.t, 0) / n : 2000;
      const tMinObs = n > 0 ? Math.min(...obsPoints.map(p => p.t)) : 1980;
      const tMaxObs = n > 0 ? Math.max(...obsPoints.map(p => p.t)) : 2026;

      let a = 0, b = 0, c = 0;
      let evalFn = t => 0;
      let tCrit = NaN;
      let equationStr = '';
      let annualRate = 0;

      if (degree === 1) {
        // Reta Linear MMQ: y = a*x + b
        let sT = 0, sY = 0, sTY = 0, sT2 = 0;
        for (const p of obsPoints) {
          sT += p.t;
          sY += p.observado;
          sTY += p.t * p.observado;
          sT2 += p.t * p.t;
        }
        const denom = n * sT2 - sT * sT;
        a = Math.abs(denom) > 1e-12 ? (n * sTY - sT * sY) / denom : 0;
        b = (sY - a * sT) / (n || 1);
        evalFn = t => a * t + b;
        annualRate = a;

        if (Math.abs(a) > 1e-10) {
          tCrit = (criticalLimit - b) / a;
        }
        const signB = b >= 0 ? '+' : '-';
        equationStr = `ŷ = ${a.toFixed(4)}x ${signB} ${Math.abs(b).toFixed(2)}`;
      } else {
        // Parábola MMQ: y = a*x² + b*x + c (centrada em u = t - tMean para estabilidade numérica)
        let s0 = n, s1 = 0, s2 = 0, s3 = 0, s4 = 0;
        let sy0 = 0, sy1 = 0, sy2 = 0;
        for (const p of obsPoints) {
          const u = p.t - tMean;
          const u2 = u * u;
          s1 += u;
          s2 += u2;
          s3 += u2 * u;
          s4 += u2 * u2;
          sy0 += p.observado;
          sy1 += u * p.observado;
          sy2 += u2 * p.observado;
        }
        const [Cu, Bu, Au] = solveSystem3x3(
          [
            [s0, s1, s2],
            [s1, s2, s3],
            [s2, s3, s4]
          ],
          [sy0, sy1, sy2]
        );

        evalFn = t => {
          const u = t - tMean;
          return Au * u * u + Bu * u + Cu;
        };

        // Taxa instantânea anual no final da série observada (derivada dy/dt em tMaxObs)
        annualRate = 2 * Au * (tMaxObs - tMean) + Bu;

        a = Au;
        b = Bu - 2 * Au * tMean;
        c = Cu - Bu * tMean + Au * tMean * tMean;

        const Cshift = Cu - criticalLimit;
        if (Math.abs(Au) > 1e-12) {
          const disc = Bu * Bu - 4 * Au * Cshift;
          if (disc >= 0) {
            const sq = Math.sqrt(disc);
            const r1 = tMean + (-Bu - sq) / (2 * Au);
            const r2 = tMean + (-Bu + sq) / (2 * Au);
            const futureRoots = [r1, r2].filter(r => r > tMaxObs - 1).sort((x, y) => x - y);
            const afterStartRoots = [r1, r2].filter(r => r > tMinObs).sort((x, y) => x - y);
            tCrit = futureRoots.length > 0
              ? futureRoots[0]
              : afterStartRoots.length > 0
              ? afterStartRoots[0]
              : Math.max(r1, r2);
          }
        } else if (Math.abs(Bu) > 1e-10) {
          tCrit = tMean - Cshift / Bu;
        }

        const signB = b >= 0 ? '+' : '-';
        const signC = c >= 0 ? '+' : '-';
        equationStr = `ŷ = ${a.toFixed(5)}x² ${signB} ${Math.abs(b).toFixed(3)}x ${signC} ${Math.abs(c).toFixed(1)}`;
      }

      const isDecreasing = evalFn(tMaxObs) < evalFn(tMinObs);

      const meanY = n > 0 ? obsPoints.reduce((acc, p) => acc + p.observado, 0) / n : 0;
      let ssr = 0, sst = 0;
      for (const p of obsPoints) {
        const yHat = evalFn(p.t);
        const err = p.observado - yHat;
        ssr += err * err;
        sst += Math.pow(p.observado - meanY, 2);
      }
      const r2 = sst > 1e-12 ? Math.max(0, Math.min(1, 1 - ssr / sst)) : 1;
      const rmse = n > 0 ? Math.sqrt(ssr / n) : 0;

      const diaXDate = decimalYearToDate(tCrit);
      const diaXText = isFinite(tCrit) ? formatDateLongPtBR(diaXDate) : 'SEM CRUZAMENTO REAL';

      const allT = rows.map(r => toDecimalYear(r.ano, r.data)).filter(t => isFinite(t));
      const minYear = Math.floor(Math.min(...allT));
      const maxCsvYear = Math.ceil(Math.max(...allT));
      const endYear =
        isFinite(tCrit) && tCrit > minYear && tCrit < 2250
          ? Math.max(maxCsvYear, Math.ceil(tCrit) + 2)
          : maxCsvYear + 8;

      const mapByYear = new Map();
      for (const r of rows) {
        const t = toDecimalYear(r.ano, r.data);
        if (!isFinite(t)) continue;
        const yr = Math.round(t);
        const hasObs = r.observado !== null && isFinite(r.observado);
        const yHat = evalFn(t);
        mapByYear.set(yr, {
          ano: yr,
          t,
          data: r.data || `${yr}-09-15`,
          observado: hasObs ? r.observado : null,
          estimado: yHat,
          residuo: hasObs ? r.observado - yHat : null,
          isProjection: !hasObs
        });
      }

      for (let yr = minYear; yr <= endYear; yr++) {
        if (!mapByYear.has(yr)) {
          const t = yr + 0.7;
          mapByYear.set(yr, {
            ano: yr,
            t,
            data: `${yr}-09-15`,
            observado: null,
            estimado: evalFn(t),
            residuo: null,
            isProjection: true
          });
        }
      }

      const series = Array.from(mapByYear.values()).sort((x, y) => x.t - y.t);

      return {
        degree,
        a,
        b,
        c,
        annualRate,
        isDecreasing,
        r2,
        ssr,
        rmse,
        nObs: n,
        tCrit,
        diaXDate,
        diaXText,
        equationStr,
        evalFn,
        series
      };
    }

    /**
     * =========================================================================
     * 5. PARSER DE CSV E LEITURA DIRETA DA PASTA /DATA
     * =========================================================================
     */
    function parseCSVText(rawText) {
      const lines = rawText
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n')
        .split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 0 && !l.startsWith('#'));

      if (lines.length < 2) {
        throw new Error('O CSV deve ter um cabeçalho e pelo menos 2 linhas de dados.');
      }

      const headerLine = lines[0];
      const sep = (headerLine.match(/;/g) || []).length > (headerLine.match(/,/g) || []).length ? ';' : ',';

      const normalizeCol = s =>
        s
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9_]/g, '')
          .trim();

      const cols = headerLine.split(sep).map(normalizeCol);

      let idxAno = cols.findIndex(c => ['ano', 'year', 'tempo', 't', 'x'].includes(c));
      let idxData = cols.findIndex(c => ['data', 'date', 'periodo'].includes(c));
      let idxObs = cols.findIndex(c =>
        ['valor_observado', 'observado', 'valor', 'value', 'y', 'y_obs', 'medido'].includes(c)
      );
      let idxMmq = cols.findIndex(c => ['valor_mmq', 'mmq', 'estimado', 'y_hat', 'ajuste'].includes(c));
      let idxLim = cols.findIndex(c =>
        ['limite_critico', 'limite', 'limiar', 'critico', 'threshold'].includes(c)
      );

      if (cols.length === 2 && idxAno === -1 && idxObs === -1) {
        idxAno = 0;
        idxObs = 1;
      } else if (idxObs === -1 && cols.length >= 2) {
        idxObs = idxAno === 0 ? 1 : 0;
      }

      const parseNum = val => {
        if (val === undefined || val === null) return null;
        const clean = String(val).trim().replace(',', '.');
        if (!clean || ['nan', 'null', 'na'].includes(clean.toLowerCase())) return null;
        const n = Number(clean);
        return isFinite(n) ? n : null;
      };

      const rows = [];
      let detectedLimit = null;

      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(sep).map(p => p.trim());
        if (parts.length < 2) continue;

        const dataStr = idxData !== -1 ? parts[idxData] : '';
        let anoNum = idxAno !== -1 ? parseNum(parts[idxAno]) : null;
        if (anoNum === null && dataStr) {
          const match = dataStr.match(/(19\d{2}|20\d{2}|21\d{2})/);
          if (match) anoNum = Number(match[1]);
        }

        const obsVal = idxObs !== -1 ? parseNum(parts[idxObs]) : null;
        const mmqVal = idxMmq !== -1 ? parseNum(parts[idxMmq]) : null;
        const limVal = idxLim !== -1 ? parseNum(parts[idxLim]) : null;

        if (limVal !== null && detectedLimit === null) detectedLimit = limVal;

        if (anoNum !== null) {
          rows.push({
            ano: Math.round(anoNum),
            data: dataStr || `${Math.round(anoNum)}-07-01`,
            observado: obsVal,
            mmqProvided: mmqVal
          });
        }
      }

      const validObs = rows.filter(r => r.observado !== null);
      if (validObs.length < 2) {
        throw new Error('O CSV precisa ter ao menos 2 valores observados numéricos válidos.');
      }

      return { rows, detectedLimit };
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
      state.activeFileName = entry.fileName;
      state.activeFilePath = entry.path;
      updateDownloadLink();
      renderDataFolderButtons();

      try {
        const response = await fetch(entry.path, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const csvText = await response.text();
        const parsed = parseCSVText(csvText);

        state.rawRows = parsed.rows;
        state.variableName = entry.variableName;
        state.unit = entry.unit;
        state.criticalLimit = parsed.detectedLimit !== null ? parsed.detectedLimit : entry.criticalLimit;
        state.sourceName = `${entry.path} (${parsed.rows.length} LINHAS)`;

        document.getElementById('variable-name-input').value = state.variableName;
        document.getElementById('variable-unit-input').value = state.unit;
        document.getElementById('threshold-number-input').value = state.criticalLimit;

        syncSliderRange();
        refreshAll();

        if (notify) {
          showStampToast(`ARQUIVO "${entry.path}" CARREGADO!`, 'green');
        }
      } catch (err) {
        // Fallback para a série padrão caso o arquivo ainda não exista em /data ou esteja aberto via file://
        if (entry.fileName === DEFAULT_POLAR_DATA.fileName) {
          state.rawRows = DEFAULT_POLAR_DATA.rows.map(r => ({ ...r, mmqProvided: null }));
          state.variableName = DEFAULT_POLAR_DATA.variableName;
          state.unit = DEFAULT_POLAR_DATA.unit;
          state.criticalLimit = DEFAULT_POLAR_DATA.criticalLimit;
          state.sourceName = DEFAULT_POLAR_DATA.sourceName;

          document.getElementById('variable-name-input').value = state.variableName;
          document.getElementById('variable-unit-input').value = state.unit;
          document.getElementById('threshold-number-input').value = state.criticalLimit;

          syncSliderRange();
          refreshAll();

          if (notify) {
            showStampToast(`SÉRIE PADRÃO DE "${entry.path}" CARREGADA!`, 'gold');
          }
        } else {
          showStampToast(`NÃO FOI POSSÍVEL LER "${entry.path}": ${err.message}`, 'red');
        }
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

    /**
     * =========================================================================
     * 7. PLUGIN CHART.JS: ALVO / ESTRELA SERIGRÁFICA NA INTERSEÇÃO DO DIA X
     * =========================================================================
     */
    const serigraphyDiaXPlugin = {
      id: 'serigraphyDiaXPlugin',
      afterDatasetsDraw(chart) {
        const m = state.model;
        if (!m || !isFinite(m.tCrit)) return;

        const { ctx, chartArea, scales } = chart;
        const xScale = scales.x;
        const yScale = scales.y;
        if (!xScale || !yScale) return;

        const yLim = yScale.getPixelForValue(state.criticalLimit);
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

          const limLabel = `LIMIAR CRÍTICO: ${state.criticalLimit.toFixed(2)} ${state.unit}`;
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
    };

    /**
     * =========================================================================
     * 8. RENDERIZAÇÃO DOS GRÁFICOS (CHART.JS)
     * =========================================================================
     */
    function renderCharts() {
      const m = state.model;
      if (!m) return;

      const obsPoints = m.series
        .filter(r => r.observado !== null)
        .map(r => ({ x: r.t, y: r.observado }));

      const minT = m.series[0].t;
      const maxT = m.series[m.series.length - 1].t;
      const steps = 65;
      const mmqCurve = [];
      for (let i = 0; i <= steps; i++) {
        const t = minT + (i / steps) * (maxT - minT);
        mmqCurve.push({ x: t, y: m.evalFn(t) });
      }

      const allY = [...obsPoints.map(p => p.y), ...mmqCurve.map(p => p.y), state.criticalLimit];
      const yMin = Math.min(...allY);
      const yMax = Math.max(...allY);
      const pad = (yMax - yMin) * 0.15 || 1;

      const ctxMain = document.getElementById('mainMMQChart').getContext('2d');
      if (state.charts.main) state.charts.main.destroy();

      state.charts.main = new Chart(ctxMain, {
        type: 'scatter',
        data: {
          datasets: [
            {
              label: `Observado (${state.unit})`,
              data: obsPoints,
              showLine: true,
              borderColor: 'rgba(20, 17, 15, 0.35)',
              borderWidth: 1.5,
              backgroundColor: '#14110F',
              pointStyle: 'rect',
              pointRadius: 4,
              pointHoverRadius: 6,
              order: 2
            },
            {
              label: `Curva MMQ Grau ${m.degree} (${state.unit})`,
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
                  return `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(4)} ${state.unit}`;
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
                callback: v => Number(v).toFixed(2)
              },
              title: {
                display: true,
                text: `${state.variableName.toUpperCase()} (${state.unit})`,
                color: '#14110F',
                font: { family: '"JetBrains Mono", monospace', size: 11, weight: 'bold' }
              }
            }
          }
        },
        plugins: [serigraphyDiaXPlugin]
      });

      const resRows = m.series.filter(r => r.residuo !== null);
      const ctxRes = document.getElementById('residualsMMQChart').getContext('2d');
      if (state.charts.residuals) state.charts.residuals.destroy();

      state.charts.residuals = new Chart(ctxRes, {
        type: 'bar',
        data: {
          labels: resRows.map(r => r.ano),
          datasets: [
            {
              label: `Resíduo eᵢ (${state.unit})`,
              data: resRows.map(r => r.residuo),
              backgroundColor: resRows.map(r => (r.residuo >= 0 ? '#D9381E' : '#1D6F3D')),
              borderColor: '#14110F',
              borderWidth: 1.5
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
                  return `eᵢ = ${v >= 0 ? '+' : ''}${v.toFixed(4)} ${state.unit}`;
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
          const obsText = r.observado !== null ? r.observado.toFixed(4) : '—';
          const resText = r.residuo !== null ? `${r.residuo >= 0 ? '+' : ''}${r.residuo.toFixed(4)}` : '—';
          const badge = exceeded
            ? `<span class="px-2 py-0.5 bg-starRed text-cardpaper font-bold text-[10px] border border-ink">COLAPSO (${m.isDecreasing ? '&le;' : '&ge;'} LIMIAR)</span>`
            : r.isProjection
            ? `<span class="px-2 py-0.5 bg-goldYellow text-ink font-bold text-[10px] border border-ink">PROJEÇÃO MMQ</span>`
            : `<span class="px-2 py-0.5 bg-forestGreen text-cardpaper font-bold text-[10px] border border-ink">OBSERVADO</span>`;

          return `
            <tr class="${exceeded ? 'bg-posterRed/15' : 'hover:bg-goldYellow/20'}">
              <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-ink">${r.ano}</td>
              <td class="py-2.5 px-4 border-r border-ink/20 text-ink/80">${r.data}</td>
              <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-ink">${obsText}</td>
              <td class="py-2.5 px-4 border-r border-ink/20 font-bold text-posterRed">${r.estimado.toFixed(4)}</td>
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

      const rateFormatted = `${m.annualRate >= 0 ? '+' : ''}${m.annualRate.toFixed(4)} ${state.unit}/ano`;

      return escaped
        .replace(
          /\{DIA_X\}/g,
          `<strong class="bg-posterRed text-cardpaper px-1.5 py-0.5 font-mono font-bold border border-ink">${m.diaXText}</strong>`
        )
        .replace(
          /\{LIMITE\}/g,
          `<strong class="bg-goldYellow text-ink px-1.5 py-0.5 font-mono font-bold border border-ink">${state.criticalLimit.toFixed(2)} ${state.unit}</strong>`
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
      const obs = state.rawRows.filter(r => r.observado !== null).map(r => r.observado);
      const minObs = obs.length ? Math.min(...obs) : 0;
      const maxObs = obs.length ? Math.max(...obs) : 10;
      const span = Math.max(maxObs - minObs, Math.abs(state.criticalLimit) * 0.25, 1);

      let sMin, sMax;
      if (state.criticalLimit <= minObs) {
        sMin = Math.max(0, Number((Math.min(minObs, state.criticalLimit) - span * 0.35).toFixed(2)));
        sMax = Number((maxObs).toFixed(2));
      } else {
        sMin = Number((minObs).toFixed(2));
        sMax = Number((Math.max(maxObs, state.criticalLimit) + span * 0.5).toFixed(2));
      }

      const rangeSpan = Math.max(sMax - sMin, 0.5);
      const step = rangeSpan > 50 ? 0.5 : rangeSpan > 5 ? 0.05 : 0.01;

      const slider = document.getElementById('threshold-range-input');
      slider.min = Math.min(sMin, state.criticalLimit);
      slider.max = Math.max(sMax, state.criticalLimit);
      slider.step = step;
      slider.value = state.criticalLimit;

      document.getElementById('range-min-label').textContent = `${slider.min} ${state.unit}`;
      document.getElementById('range-max-label').textContent = `${slider.max} ${state.unit}`;
      document.getElementById('threshold-unit-badge').textContent = state.unit;
    }

    function refreshAll() {
      state.model = computeMMQ(state.rawRows, state.criticalLimit, state.degree);
      const m = state.model;

      document.getElementById('active-source-label').textContent = `FONTE ATIVA: ${state.sourceName}`;
      document.getElementById('card-dia-x').textContent = m.diaXText;
      document.getElementById('card-variable').textContent = `${state.variableName} (${state.unit})`;
      document.getElementById('card-threshold').textContent = `${state.criticalLimit.toFixed(2)} ${state.unit}`;

      const rowC = document.getElementById('row-coef-c');
      if (m.degree === 1) {
        document.getElementById('label-coef-a').textContent = 'Inclinação (a):';
        document.getElementById('val-coef-a').textContent = `${m.a >= 0 ? '+' : ''}${m.a.toFixed(6)}`;
        document.getElementById('label-coef-b').textContent = 'Intercepto (b):';
        document.getElementById('val-coef-b').textContent = m.b.toFixed(4);
        rowC.classList.add('hidden');
        rowC.classList.remove('flex');
      } else {
        document.getElementById('label-coef-a').textContent = 'Coef. Quadrático (a):';
        document.getElementById('val-coef-a').textContent = `${m.a >= 0 ? '+' : ''}${m.a.toFixed(6)}`;
        document.getElementById('label-coef-b').textContent = 'Coef. Linear (b):';
        document.getElementById('val-coef-b').textContent = m.b.toFixed(4);
        document.getElementById('val-coef-c').textContent = m.c.toFixed(2);
        rowC.classList.remove('hidden');
        rowC.classList.add('flex');
      }

      document.getElementById('val-annual-rate').textContent =
        `${m.annualRate >= 0 ? '+' : ''}${m.annualRate.toFixed(4)} ${state.unit}/ano`;
      document.getElementById('val-r2').textContent = `${m.r2.toFixed(4)} (${(m.r2 * 100).toFixed(2)}%)`;
      document.getElementById('val-ssr').textContent = m.ssr.toFixed(4);
      document.getElementById('val-rmse').textContent = m.rmse.toFixed(4);
      document.getElementById('val-tcrit').textContent = isFinite(m.tCrit) ? m.tCrit.toFixed(4) : 'N/A';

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
      syncSliderRange();
      refreshAll();
      loadCSVFromDataFolder(DATA_FOLDER_CATALOG[0], false);
      setInterval(updateCountdownClock, 1000);

      // Recarregar arquivo atual da pasta /data
      document.getElementById('btn-reset-dataset').addEventListener('click', () => {
        const currentEntry =
          DATA_FOLDER_CATALOG.find(item => item.fileName === state.activeFileName) ||
          DATA_FOLDER_CATALOG[0];
        loadCSVFromDataFolder(currentEntry, true);
      });

      // Baixar CSV direto da pasta /data
      document.getElementById('btn-download-sample').addEventListener('click', downloadCSVFromDataFolder);

      // Seletor de Grau do Polinômio MMQ (Grau 1 vs Grau 2)
      document.querySelectorAll('.degree-selector-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.degree = Number(btn.dataset.degree);
          document.querySelectorAll('.degree-selector-btn').forEach(b => {
            if (Number(b.dataset.degree) === state.degree) {
              b.className =
                'degree-selector-btn stamp-btn py-2.5 px-3 bg-posterRed text-cardpaper font-mono text-xs font-bold uppercase cursor-pointer';
            } else {
              b.className =
                'degree-selector-btn stamp-btn py-2.5 px-3 bg-cardpaper text-ink font-mono text-xs font-bold uppercase cursor-pointer';
            }
          });
          refreshAll();
        });
      });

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
