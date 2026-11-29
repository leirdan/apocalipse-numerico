import numpy as np
import pandas as pd

from apocalipse_numerico.dados import ANO_BASE, carregar_dados_mmq, deslocar_tempo, positivar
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


def main() -> None:
    dados = carregar_dados_mmq()
    pd.set_option("display.max_rows", None)
    pd.set_option("display.width", 200)

    for nome, df in dados.items():
        x = deslocar_tempo(df["time"].to_numpy())  # t = ano - ANO_BASE
        y = df["mass (gt)"].to_numpy()
        y_pos = positivar(y)  # dataset transformado para os modelos em ln(y)
        resultados = _ajusta(x, y, y_pos)

        print(f"\n=== {nome} — g(x) e erro (g(x) - real) em todos os {len(x)} pontos (Gt, ANO_BASE = {ANO_BASE}) ===")
        colunas = {("ano", ""): df["time"].to_numpy(), ("real", ""): y}
        for modelo, (_, previsto) in resultados.items():
            colunas[(modelo, "g(x)")] = previsto
            colunas[(modelo, "erro")] = previsto - y
        tabela = pd.DataFrame(colunas)
        print(tabela.to_string(index=False, float_format=lambda v: f"{v:.2f}"))

        print(f"\n=== {nome} — coeficientes ===")
        for modelo, (coefs, _) in resultados.items():
            print(f"{modelo:<12} " + ", ".join(f"{c:.6g}" for c in coefs))
