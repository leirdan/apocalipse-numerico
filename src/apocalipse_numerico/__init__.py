import numpy as np

from apocalipse_numerico.dados import carregar_dados_mmq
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


def main() -> None:
    dados = carregar_dados_mmq()

    for nome, df in dados.items():
        x = df["time"].to_numpy()
        y = df["mass (gt)"].to_numpy()
        ultimo = df.iloc[-1]
        x_final, y_final = np.float64(ultimo["time"]), ultimo["mass (gt)"]

        print(f"\n=== {nome} — último ponto: t = {x_final}, massa real = {y_final:.2f} Gt ===")
        print(f"{'modelo':<12} {'coeficientes':<52} {'previsto (Gt)':>14} {'erro (Gt)':>11}")
        for modelo, (funcao, coef, em_log) in MODELOS.items():
            try:
                coefs = coef(x, y)
            except ValueError as erro:
                print(f"{modelo:<12} não aplicável: {erro}")
                continue
            previsto = funcao(x_final, *coefs)
            if em_log:
                previsto = np.exp(previsto) 
            previsto = float(previsto)
            texto_coefs = ", ".join(f"{c:.6g}" for c in coefs)
            print(f"{modelo:<12} {texto_coefs:<52} {previsto:>14.2f} {previsto - y_final:>11.2f}")
