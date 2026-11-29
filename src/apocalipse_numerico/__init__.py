from datetime import datetime

import numpy as np
import pandas as pd

from apocalipse_numerico.dados import ANO_BASE, PASTA_DADOS, carregar_dados_mmq, deslocar_tempo, positivar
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

# nome_do_metodo: modelo, funcao_de_ajuste, se_retorna_ln(y)
MODELOS = {
    "linear": (linear, coef_linear, False),
    "logaritmica": (logaritmica, coef_logaritmica, False),
    "quadratica": (quadratica, coef_quadratica, False),
    "exponencial": (exponencial, coef_exponencial, True),
    "potencia": (potencia, coef_potencia, True),
    "geometrica": (geometrica, coef_geometrica, True),
}

def _ajusta(x: np.ndarray, y: np.ndarray, y_pos: np.ndarray) -> dict[str, tuple[tuple[float, ...], np.ndarray]]:
    """Ajusta cada modelo e o aplica em todos os pontos x. Devolve {modelo: (coeficientes, previstos)}."""
    resultados = {}
    for modelo, (funcao, coef, em_log) in MODELOS.items():
        if em_log:
            coefs = coef(x, y_pos)
            previsto = -np.exp(funcao(x, *coefs))  # ln|y| -> y, com o sinal da massa
        else:
            coefs = coef(x, y)
            previsto = funcao(x, *coefs)
        resultados[modelo] = (coefs, previsto)
    return resultados


PASTA_LOGS = PASTA_DADOS / "logs"


def _resumo(nome: str, y: np.ndarray, resultados: dict) -> str:
    """Tabela-resumo por modelo: erro médio absoluto, coeficientes e R²."""
    linhas = [
        f"\n=== {nome} — resumo ===",
        f"{'modelo':<12} {'erro médio abs (Gt)':>20} {'r^2':>10}   coeficientes",
    ]
    for modelo, (coefs, previsto) in resultados.items():
        erro_medio = np.mean(np.abs(previsto - y))
        coefs_txt = ", ".join(f"{c:.6g}" for c in coefs)
        linhas.append(f"{modelo:<12} {erro_medio:>20.2f} {r2(previsto, y):>10.6f}   {coefs_txt}")
    return "\n".join(linhas)


def _tabela(nome: str, df: pd.DataFrame, y: np.ndarray, resultados: dict) -> str:
    """Tabela completa com g(x) e erro de cada modelo em todos os pontos."""
    colunas = {("ano", ""): df["time"].to_numpy(), ("real", ""): y}
    for modelo, (_, previsto) in resultados.items():
        colunas[(modelo, "g(x)")] = previsto
        colunas[(modelo, "erro")] = previsto - y
    tabela = pd.DataFrame(colunas).to_string(index=False, float_format=lambda v: f"{v:.2f}")
    cabecalho = (
        f"\n=== {nome} — g(x) e erro (g(x) - real) em todos os {len(y)} pontos "
        f"(Gt, ANO_BASE = {ANO_BASE}) ==="
    )
    return f"{cabecalho}\n{tabela}"


def main() -> None:
    PASTA_LOGS.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    caminho_log = PASTA_LOGS / f"execucao_{timestamp}.txt"

    with open(caminho_log, "w", encoding="utf-8") as log:
        for nome, df in carregar_dados_mmq().items():
            x = deslocar_tempo(df["time"].to_numpy())  # t = ano - ANO_BASE
            y = df["mass (gt)"].to_numpy()
            y_pos = positivar(y)  # dataset transformado para os modelos em ln(y)
            resultados = _ajusta(x, y, y_pos)

            resumo = _resumo(nome, y, resultados)
            print(resumo)
            log.write(_tabela(nome, df, y, resultados) + "\n")
            log.write(resumo + "\n")

    print(f"\nTabela completa salva em {caminho_log}")
