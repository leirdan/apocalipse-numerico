from pathlib import Path

import numpy as np
import pandas as pd

from apocalipse_numerico.mmq import coef_exponencial, coef_geometrica, coef_linear, coef_logaritmica, coef_potencia, coef_quadratica, exponencial, geometrica, linear, logaritmica, potencia, quadratica, r2
from apocalipse_numerico.tipos import Coeficientes, Datasets, DefinicaoModelo, Resultados, Vetor

# Valor usado no lugar de y = 0, já que ln(0) não existe
EPSILON_Y = 1e-2

# os anos passam a ser contados a partir de ANO_BASE para evitar underflow
# com o modelo da potência. 
ANO_BASE = 1990

PASTA_DADOS = Path(__file__).resolve().parents[2] / "data"
PASTA_LOGS = PASTA_DADOS / "logs"
PASTA_CSV = PASTA_DADOS / "csv"

ANO_FINAL_PREVISAO = 2070
PERIODOS_POR_ANO = 12
ANOS_RESUMO_PREVISAO = [2030, 2040, 2050, 2060, 2070]  # anos a serem mostrados no terminal

COLUNAS = ["time", "mass (gt)", "uncertainty (gt)"]

ARQUIVOS = {
    "antarctica": "antarctica_mass_200204_202609.txt",
    "greenland": "greenland_mass_200204_202609.txt",
}

# nome_do_metodo: modelo, funcao_de_ajuste, se_retorna_ln(y)
MODELOS: dict[str, DefinicaoModelo] = {
    "linear": (linear, coef_linear, False),
    "logaritmica": (logaritmica, coef_logaritmica, False),
    "quadratica": (quadratica, coef_quadratica, False),
    "exponencial": (exponencial, coef_exponencial, True),
    "potencia": (potencia, coef_potencia, True),
    "geometrica": (geometrica, coef_geometrica, True),
}

def carregar_dados_mmq(pasta_origem: Path | str = PASTA_DADOS) -> Datasets:
    pasta_origem = Path(pasta_origem)
    datasets = {}

    for nome, arquivo in ARQUIVOS.items():
        caminho = pasta_origem / arquivo
        if caminho.exists():
            df = pd.read_csv(
                caminho,
                sep=r"\s+",
                comment="H",  # usando 'H' como critério pra identificar quais linhas são comentários
                names=COLUNAS,
                header=None,
            )
            # colunas adicionais para preservar a informação original
            df["t"] = deslocar_tempo(df["time"].to_numpy())  # t = ano - ANO_BASE
            df["mass_pos"] = positivar(df["mass (gt)"].to_numpy())  # y > 0 para os modelos em ln(y)
            datasets[nome] = df
            print(f"Dados de '{nome}' carregados com sucesso! Total de linhas: {len(df)}")
        else:
            print(f"Aviso: Arquivo {caminho} não encontrado.")

    return datasets


def positivar(y: Vetor) -> Vetor:
    """Transforma as massas em valores > 0 para os modelos em ln(y): usa |y| e troca y = 0 por EPSILON_Y"""
    abs_y = np.abs(y)
    return np.where(abs_y == 0, EPSILON_Y, abs_y)

def deslocar_tempo(x: Vetor) -> Vetor:
    """Transforma o ano decimal em tempo decorrido desde ANO_BASE"""
    return x - ANO_BASE


def aplica_modelo(id_modelo: str, coefs: Coeficientes, x: Vetor) -> Vetor:
    modelo, _, em_log = MODELOS[id_modelo]
    if em_log:
        return -np.exp(modelo(x, *coefs))  # convertendo y para o quadrante original
    return modelo(x, *coefs)


def ajusta_com_modelos(x: Vetor, y: Vetor, y_pos: Vetor) -> Resultados:
    resultados: Resultados = {}
    for modelo, (_, coef, em_log) in MODELOS.items():
        coefs = coef(x, y_pos if em_log else y)
        resultados[modelo] = (coefs, aplica_modelo(modelo, coefs, x))
    return resultados
def gerar_anos(ultimo_ano: float) -> Vetor:
    passo = 1 / PERIODOS_POR_ANO
    inicio = np.floor(ultimo_ano * PERIODOS_POR_ANO + 1) / PERIODOS_POR_ANO
    n = int(round((ANO_FINAL_PREVISAO + 1 - inicio) / passo))
    return inicio + passo * np.arange(n)


def texto_previsao(nome: str, ultimo_ano: float, resultados: Resultados, anos: Vetor | None = None) -> str:
    """Aplica cada um dos modelos a uma série de anos"""
    if anos is None:
        anos = gerar_anos(ultimo_ano)
    colunas = {"ano": anos}
    for modelo, (coefs, _) in resultados.items():
        colunas[modelo] = aplica_modelo(modelo, coefs, anos - ANO_BASE)
    tabela = pd.DataFrame(colunas).to_string(
        index=False, formatters={"ano": lambda v: f"{v:.3f}"}, float_format=lambda v: f"{v:.2f}"
    )
    return f"\n=== {nome} — previsão da massa (Gt) ===\n{tabela}"


def texto_resumo(nome: str, y: Vetor, resultados: Resultados) -> str:
    """Tabela-resumo por modelo"""
    linhas = [
        f"\n=== {nome} — resumo ===",
        f"{'modelo':<12} {'erro médio abs (Gt)':>20} {'r^2':>10}   coeficientes",
    ]
    for modelo, (coefs, ajuste) in resultados.items():
        erro_medio = np.mean(np.abs(ajuste - y))
        coefs_txt = ", ".join(f"{c:.6g}" for c in coefs)
        linhas.append(f"{modelo:<12} {erro_medio:>20.2f} {r2(ajuste, y):>10.6f}   {coefs_txt}")
    return "\n".join(linhas)


# Funções utilitárias para criação dos CSVs

def df_erros(nome: str, df: pd.DataFrame, y: Vetor, resultados: Resultados) -> pd.DataFrame:
    """dataset, modelo, ano, real, ajuste, erro — g(x) e erro de cada modelo nos pontos medidos."""
    return pd.concat(
        pd.DataFrame({
            "dataset": nome,
            "modelo": modelo,
            "ano": df["time"].to_numpy(),
            "real": y,
            "ajuste": ajuste,
            "erro": ajuste - y,
        })
        for modelo, (_, ajuste) in resultados.items()
    )


def df_previsoes(nome: str, df: pd.DataFrame, y: Vetor, resultados: Resultados) -> pd.DataFrame:
    """dataset, modelo, ano, tipo, real, valor — de 2002 a ANO_FINAL_PREVISAO.
    'observado': anos com medição (valor = g(x), real = medição);
    'previsto': fatias de 1/PERIODOS_POR_ANO após o último dado (real vazio)."""
    anos_obs = df["time"].to_numpy()
    anos_prev = gerar_anos(anos_obs[-1])
    anos = np.concatenate([anos_obs, anos_prev])
    tipo = ["observado"] * len(anos_obs) + ["previsto"] * len(anos_prev)
    real = np.concatenate([y, np.full(len(anos_prev), np.nan)])
    return pd.concat(
        pd.DataFrame({
            "dataset": nome,
            "modelo": modelo,
            "ano": anos,
            "tipo": tipo,
            "real": real,
            "valor": aplica_modelo(modelo, coefs, anos - ANO_BASE),
        })
        for modelo, (coefs, _) in resultados.items()
    )


def df_resumo(nome: str, y: Vetor, resultados: Resultados) -> pd.DataFrame:
    """dataset, modelo, erro_medio_abs, r2, a, b, c (c vazio nos modelos de 2 coeficientes)."""
    linhas = []
    for modelo, (coefs, ajuste) in resultados.items():
        a, b, c = (*coefs, np.nan)[:3]
        linhas.append({
            "dataset": nome,
            "modelo": modelo,
            "erro_medio_abs": np.mean(np.abs(ajuste - y)),
            "r2": r2(ajuste, y),
            "a": a,
            "b": b,
            "c": c,
        })
    return pd.DataFrame(linhas)


def salvar_saidas(timestamp: str, texto: str, erros: list[pd.DataFrame],
                  previsoes: list[pd.DataFrame], resumos: list[pd.DataFrame]) -> list[Path]:
    PASTA_LOGS.mkdir(parents=True, exist_ok=True)
    PASTA_CSV.mkdir(parents=True, exist_ok=True)
    caminho_txt = PASTA_LOGS / f"resumo_{timestamp}.txt"
    caminho_txt.write_text(texto, encoding="utf-8")
    csvs = {
        PASTA_CSV / f"resumo_{timestamp}.csv": resumos,
        PASTA_CSV / f"erros_modelos_{timestamp}.csv": erros,
        PASTA_CSV / f"previsoes_{timestamp}.csv": previsoes,
    }
    for caminho, partes in csvs.items():
        pd.concat(partes).to_csv(caminho, index=False)
    return [caminho_txt, *csvs]
