# Apocalipse Numérico

## Estrutura

- `data/`: arquivos de dados (`antarctica_mass_*.txt`, `greenland_mass_*.txt`)
- `src/apocalipse_numerico/dados.py`: carregamento dos dados
- `src/apocalipse_numerico/mmq.py`: Método dos Mínimos Quadrados e modelos 
- `src/apocalipse_numerico/sistemas_lineares.py`: eliminação de Gauss e retrosubstituição 

- `src/apocalipse_numerico/backtest/`: validação das curvas (R² no treino × erro no teste)
  - `tabelas.py`: gera as tabelas
  - `Analise R2 Resultados.md`: análise escrita do R² de cada curva


## Uso

```bash
uv run main                       # ou: .venv/Scripts/python -m apocalipse_numerico
.venv/Scripts/python -m apocalipse_numerico.backtest
.venv/Scripts/python -m apocalipse_numerico.backtest.tabelas
.venv/Scripts/python -m apocalipse_numerico.backtest.graficos
```

## Lista de integrantes e tarefas
- Alexandre Ribeiro Nunes Filho: implementação de análises e testes dos modelos, apresentação
- André Lucas Gonçalves Gomes: site, apresentação
- Andriel Vinicius de Medeiros Fernandes: implementação do MMQ, análise de curvas, apresentação
- Jefferson Tafarel Fernandes Rocha: demonstração e implementação dos coeficientes exponenciais e de potência
- Maria Paz Marcato: site, apresentação
- Raoni Marti Silvestre Silva: manifesto, apresentação
- Rhyan Victor Rocha Mender: complemento, apresentação
- Thiago Freire Cavalcante: contexto, apresentação
