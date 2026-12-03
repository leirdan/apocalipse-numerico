import contextlib
import io
from pathlib import Path

import numpy as np
import pandas as pd

from apocalipse_numerico.dados import (
    aplica_modelo,
    ajusta_com_modelos,
    carregar_dados_mmq,
)
from apocalipse_numerico.mmq import r2

PASTA_BACKTEST = Path(__file__).resolve().parent
PASTA_CSV = PASTA_BACKTEST / "csv"

ANO_CORTE = 2021.0
CORTES_ROBUSTEZ = [2016.0, 2018.0, 2020.0, 2021.0, 2022.0]


def backtest(df: pd.DataFrame, ano_corte: float = ANO_CORTE) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Ajusta cada curva no treino e mede o erro no período de teste.
    
    Devolve (resumo por modelo, previsões ponto a ponto no período de teste).
    """
    treino = df[df["time"] < ano_corte]
    teste = df[df["time"] >= ano_corte]

    # y em Gt (espaço original) e t em anos desde ANO_BASE (ver dados.deslocar_tempo)
    y_tr = treino["mass (gt)"].to_numpy()
    y_te = teste["mass (gt)"].to_numpy()
    t_te = teste["t"].to_numpy()

    # `ajusta_com_modelos` decide sozinho quais modelos precisam de mass_pos
    # (os que trabalham em ln(y)) e devolve, por modelo, (coeficientes, ajuste no treino).
    resultados = ajusta_com_modelos(treino["t"].to_numpy(), y_tr, treino["mass_pos"].to_numpy())

    linhas, previsoes = [], []
    for modelo, (coefs, ajuste_treino) in resultados.items():
        # extrapola a curva, já ajustada no treino, para os anos do teste
        pred = aplica_modelo(modelo, coefs, t_te)
        erro = pred - y_te
        linhas.append({
            "modelo": modelo,
            # R² calculado com o ajuste no treino
            "r2_treino": r2(ajuste_treino, y_tr),
            # erros de previsão em (Gt)
            "mae_teste": np.mean(np.abs(erro)),
            "rmse_teste": np.sqrt(np.mean(erro**2)),
            # erro acumulado no fim da série
            "erro_ultimo_ponto": erro[-1],
        })
        previsoes.append(pd.DataFrame({"modelo": modelo, "ano": teste["time"].to_numpy(),
                                       "real": y_te, "previsto": pred}))

    resumo = pd.DataFrame(linhas)
    # ranking para relatoiro
    resumo["rank_r2_treino"] = resumo["r2_treino"].round(9).rank(ascending=False, method="min").astype(int)
    resumo["rank_mae_teste"] = resumo["mae_teste"].round(6).rank(method="min").astype(int)
    return resumo, pd.concat(previsoes)


def robustez(df: pd.DataFrame, cortes: list[float] = CORTES_ROBUSTEZ) -> pd.DataFrame:
    """MAE de teste de cada modelo para vários anos de corte.

    Linhas = modelos, colunas = cortes
    """
    colunas = {}
    for corte in cortes:
        resumo, _ = backtest(df, corte)
        colunas[int(corte)] = resumo.set_index("modelo")["mae_teste"]
    return pd.DataFrame(colunas)


def main() -> None:
    """Roda o backtest para Antártica e Groenlândia e grava os CSVs."""
    PASTA_CSV.mkdir(parents=True, exist_ok=True)
    pd.set_option("display.float_format", lambda v: f"{v:,.2f}")

    with contextlib.redirect_stdout(io.StringIO()):
        datasets = carregar_dados_mmq()

    for nome, df in datasets.items():
        resumo, previsoes = backtest(df)
        rob = robustez(df)
        print(f"\n=== {nome} — backtest (corte {ANO_CORTE:.0f}) ===")
        print(resumo.to_string(index=False))
        print(f"\n=== {nome} — MAE de teste por ano de corte ===")
        print(rob.to_string())

        # três CSVs por região: resumo, previsões ponto a ponto e robustez
        resumo.to_csv(PASTA_CSV / f"backtest_resumo_{nome}.csv", index=False)
        previsoes.to_csv(PASTA_CSV / f"backtest_previsoes_{nome}.csv", index=False)
        rob.to_csv(PASTA_CSV / f"backtest_robustez_{nome}.csv")

    print(f"\nCSVs gravados em: {PASTA_CSV}")
