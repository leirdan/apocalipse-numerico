# Exporta os resultados do MMQ em CSV para o site (site-manifesto/data)
#
# Arquivos gerados:
#   <dataset>.csv -> uma linha por medição + linhas de previsão (coluna "real" vazia),
#                    com o valor estimado g(x) de cada um dos 6 modelos
#   resumo.csv    -> coeficientes, R², soma dos quadrados dos resíduos e erro médio
#                    de cada modelo em cada dataset
from pathlib import Path

import numpy as np
import pandas as pd

from apocalipse_numerico.dados import ANO_BASE
from apocalipse_numerico.mmq import r2, sq_res

PASTA_SITE_DADOS = Path(__file__).resolve().parents[2] / "site-manifesto" / "data"

# Até que ano o site mostra a previsão de cada modelo
ANO_FIM_PREVISAO = 2070


def anos_previsao(ultimo_ano: float) -> np.ndarray:
    """Anos inteiros depois da última medição, até ANO_FIM_PREVISAO."""
    return np.arange(np.floor(ultimo_ano) + 1, ANO_FIM_PREVISAO + 1, dtype=float)


def exportar_dataset(nome: str, anos: np.ndarray, y: np.ndarray, anos_prev: np.ndarray,
                     previstos: dict[str, np.ndarray], previsoes_futuras: dict[str, np.ndarray],
                     pasta: Path = PASTA_SITE_DADOS) -> Path:
    """Grava <nome>.csv com: ano, real, e o g(x) de cada modelo (medições + previsão)."""
    pasta.mkdir(parents=True, exist_ok=True)

    medidos = pd.DataFrame({"ano": anos, "real": y})
    futuros = pd.DataFrame({"ano": anos_prev, "real": np.nan})
    for modelo in previstos:
        medidos[modelo] = previstos[modelo]
        futuros[modelo] = previsoes_futuras[modelo]

    caminho = pasta / f"{nome}.csv"
    pd.concat([medidos, futuros], ignore_index=True).to_csv(caminho, index=False, float_format="%.4f")
    return caminho


def linhas_resumo(nome: str, y: np.ndarray, resultados: dict) -> list[dict]:
    """Uma linha por modelo com coeficientes, R², SQRes e erro médio absoluto."""
    linhas = []
    for modelo, (coefs, previsto) in resultados.items():
        a, b, *resto = coefs
        linhas.append({
            "dataset": nome,
            "modelo": modelo,
            "a": a,
            "b": b,
            "c": resto[0] if resto else np.nan,
            "r2": r2(previsto, y),
            "sq_res": sq_res(previsto, y),
            "erro_medio_abs": float(np.mean(np.abs(previsto - y))),
            "ano_base": ANO_BASE,
        })
    return linhas


def exportar_resumo(linhas: list[dict], pasta: Path = PASTA_SITE_DADOS) -> Path:
    pasta.mkdir(parents=True, exist_ok=True)
    caminho = pasta / "resumo.csv"
    pd.DataFrame(linhas).to_csv(caminho, index=False, float_format="%.10g")
    return caminho
