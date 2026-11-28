from apocalipse_numerico.dados import carregar_dados_mmq
from apocalipse_numerico.mmq import coef_a, coef_b


def main() -> None:
    dados = carregar_dados_mmq()

    for nome, df in dados.items():
        x = df["time"].to_numpy()
        y = df["mass (gt)"].to_numpy()
        a = coef_a(x, y, len(x))
        b = coef_b(x, y, len(x))

        print(f"\nCoeficientes encontrados ({nome}):")
        print(f"  a = {a}")
        print(f"  b = {b}")
