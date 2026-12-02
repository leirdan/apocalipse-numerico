import sys
import pandas as pd

from apocalipse_numerico.backtest import PASTA_CSV

NOMES = {"antarctica": "Antártica", "greenland": "Groenlândia"}

def num(valor: float, decimais: int) -> str:
    """Formata no padrão brasileiro"""
    return f"{valor:,.{decimais}f}".replace(",", "_").replace(".", ",").replace("_", ".")


def tabela_resumo(df: pd.DataFrame) -> str:
    """Tabela do ajuste no treino x erro no teste"""
    linhas = [
        "| Curva | R² (treino) | MAE (teste) | RMSE (teste) | Erro no último ano | Posição R² | Posição MAE |",
        "| --- | ---: | ---: | ---: | ---: | :---: | :---: |",
    ]
    for _, r in df.iterrows():
        # R² com 3 casas 
        # erros em Gt com 1 casa
        linhas.append(
            f"| {r['modelo']} | {num(r['r2_treino'], 3)} | {num(r['mae_teste'], 1)} | "
            f"{num(r['rmse_teste'], 1)} | {num(r['erro_ultimo_ponto'], 1)} | "
            f"{int(r['rank_r2_treino'])}º | {int(r['rank_mae_teste'])}º |"
        )
    return "\n".join(linhas)


def tabela_robustez(df: pd.DataFrame) -> str:
    """Uma coluna de MAE de teste para cada ano de corte (2016 a 2022)."""
    cortes = [c for c in df.columns if c != "modelo"]
    linhas = [
        "| Curva | " + " | ".join(f"corte {c}" for c in cortes) + " |",
        "| --- | " + " | ".join("---:" for _ in cortes) + " |",
    ]
    for _, r in df.iterrows():
        linhas.append(
            f"| {r['modelo']} | " + " | ".join(num(r[c], 1) for c in cortes) + " |"
        )
    return "\n".join(linhas)


def montar_tabelas() -> str:
    """Monta o bloco para colar no Markdown."""
    blocos = []
    for chave, nome in NOMES.items():
        # Aqui é só leitura
        resumo = pd.read_csv(PASTA_CSV / f"backtest_resumo_{chave}.csv")
        robustez = pd.read_csv(PASTA_CSV / f"backtest_robustez_{chave}.csv")
        blocos.append(f"### {nome}\n\n**Ajuste no treino (até 2020) e erro na previsão (2021 em diante)**\n\n"
                      f"{tabela_resumo(resumo)}\n\n"
                      f"**MAE de teste para diferentes anos de corte**\n\n"
                      f"{tabela_robustez(robustez)}\n")
    return "\n".join(blocos)

def main() -> None:

    if not PASTA_CSV.exists():
        sys.exit("CSVs não encontrados. Rode antes: python -m apocalipse_numerico.backtest")
    print(montar_tabelas())


if __name__ == "__main__":
    main()
