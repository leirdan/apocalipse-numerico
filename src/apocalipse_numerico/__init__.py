from datetime import datetime

import numpy as np
import pandas as pd

from apocalipse_numerico.dados import ANO_BASE, PASTA_DADOS, carregar_dados_mmq
from apocalipse_numerico.mmq import (
    coef_exponencial,
    coef_geometrica,
    coef_linear,
    coef_logaritmica,
    coef_potencia,
    coef_quadratica,
    exponencial,
    geometrica,
    linear,
    logaritmica,
    potencia,
    quadratica,
    r2
)

PASTA_LOGS = PASTA_DADOS / "logs"

# nome_do_metodo: modelo, funcao_de_ajuste, se_retorna_ln(y)
MODELOS = {
    "linear": (linear, coef_linear, False),
    "logaritmica": (logaritmica, coef_logaritmica, False),
    "quadratica": (quadratica, coef_quadratica, False),
    "exponencial": (exponencial, coef_exponencial, True),
    "potencia": (potencia, coef_potencia, True),
    "geometrica": (geometrica, coef_geometrica, True),
}

def _avalia(id: str, coefs: tuple[float, ...], x: np.ndarray) -> np.ndarray:
    """Aplica os coeficientes e um vetor X em um modelo"""
    modelo, _, em_log = MODELOS[id]
    if em_log:
        return -np.exp(modelo(x, *coefs))  # ln|y| -> y
    return modelo(x, *coefs)


def _ajusta(x: np.ndarray, y: np.ndarray, y_pos: np.ndarray) -> dict[str, tuple[tuple[float, ...], np.ndarray]]:
    """Ajusta cada modelo e o aplica em todos os pontos x. Devolve {modelo: (coeficientes, ajuste)}."""
    resultados = {}
    for modelo, (_, coef, em_log) in MODELOS.items():
        coefs = coef(x, y_pos if em_log else y)
        resultados[modelo] = (coefs, _avalia(modelo, coefs, x))
    return resultados


ANO_FINAL_PREVISAO = 2060
PERIODOS_POR_ANO = 12  
ANOS_RESUMO_PREVISAO = [2030, 2040, 2050, 2060]  # anos mostrados no terminal

def _gerar_anos(ultimo_ano: float) -> np.ndarray:
    passo = 1 / PERIODOS_POR_ANO
    inicio = np.floor(ultimo_ano * PERIODOS_POR_ANO + 1) / PERIODOS_POR_ANO
    n = int(round((ANO_FINAL_PREVISAO + 1 - inicio) / passo))
    return inicio + passo * np.arange(n)


def _previsao(nome: str, ultimo_ano: float, resultados: dict, anos: np.ndarray | None = None) -> str:
    """Aplica cada um dos modelos a uma série de anos"""
    if anos is None:
        anos = _gerar_anos(ultimo_ano)
    colunas = {"ano": anos}
    for modelo, (coefs, _) in resultados.items():
        colunas[modelo] = _avalia(modelo, coefs, anos - ANO_BASE)
    tabela = pd.DataFrame(colunas).to_string(
        index=False, formatters={"ano": lambda v: f"{v:.3f}"}, float_format=lambda v: f"{v:.2f}"
    )
    return (
        f"\n=== {nome} — previsão da massa (Gt) até {ANO_FINAL_PREVISAO} "
        f"({PERIODOS_POR_ANO} períodos por ano) ===\n{tabela}"
    )


def _resumo(nome: str, y: np.ndarray, resultados: dict) -> str:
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


def _tabela(nome: str, df: pd.DataFrame, y: np.ndarray, resultados: dict) -> str:
    """Tabela completa com g(x) e erro de cada modelo em todos os pontos."""
    colunas = {("ano", ""): df["time"].to_numpy(), ("real", ""): y}
    for modelo, (_, ajuste) in resultados.items():
        colunas[(modelo, "g(x)")] = ajuste
        colunas[(modelo, "erro")] = ajuste - y
    tabela = pd.DataFrame(colunas).to_string(index=False, float_format=lambda v: f"{v:.2f}")
    cabecalho = (
        f"\n=== {nome} — g(x) e erro (g(x) - real) em todos os {len(y)} pontos "
        f"(Gt, ANO_BASE = {ANO_BASE}) ==="
    )
    return f"{cabecalho}\n{tabela}"


def main() -> None:
    PASTA_LOGS.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    caminho_log = PASTA_LOGS / f"log_{timestamp}.txt"

    with open(caminho_log, "w", encoding="utf-8") as log:
        for nome, df in carregar_dados_mmq().items():
            y = df["mass (gt)"].to_numpy()
            resultados = _ajusta(df["t"].to_numpy(), y, df["mass_pos"].to_numpy())
            ultimo_ano = df["time"].iloc[-1]

            resumo = _resumo(nome, y, resultados)
            print(resumo)
            print(_previsao(nome, ultimo_ano, resultados, np.array(ANOS_RESUMO_PREVISAO)))
            log.write(_tabela(nome, df, y, resultados) + "\n")
            log.write(resumo + "\n")
            log.write(_previsao(nome, ultimo_ano, resultados) + "\n")

    print(f"\nTabela completa salva em {caminho_log}")
