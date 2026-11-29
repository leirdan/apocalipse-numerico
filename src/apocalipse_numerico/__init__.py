import numpy as np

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

def _imprime(rotulo: str, coefs: tuple[float, ...], previsto: float, y_final: float) -> None:
    texto_coefs = ", ".join(f"{c:.6g}" for c in coefs)
    print(f"{rotulo:<24} {texto_coefs:<44} {previsto:>14.2f} {previsto - y_final:>11.2f}")


def main() -> None:
    dados = carregar_dados_mmq()

    for nome, df in dados.items():
        x = deslocar_tempo(df["time"].to_numpy())  # t = ano - ANO_BASE
        y = df["mass (gt)"].to_numpy()
        y_pos = positivar(y)  # dataset transformado para os modelos em ln(y)
        ultimo = df.iloc[-1]
        x_final, y_final = deslocar_tempo(np.float64(ultimo["time"])), ultimo["mass (gt)"]

        print(f"\n=== {nome} — último ponto: t = {x_final:.2f} ({x_final + ANO_BASE:.2f}), massa real = {y_final:.2f} Gt ===")
        print(f"{'modelo':<24} {'coeficientes':<44} {'previsto (Gt)':>14} {'erro (Gt)':>11}")
        for modelo, (funcao, coef, em_log) in MODELOS.items():
            if em_log:
                coefs = coef(x, y_pos)
                previsto = -np.exp(funcao(x_final, *coefs))  # ln|y| -> y, com o sinal da massa
            else:
                coefs = coef(x, y)
                previsto = funcao(x_final, *coefs)
            _imprime(modelo, coefs, float(previsto), y_final)
