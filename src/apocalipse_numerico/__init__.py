from datetime import datetime

import numpy as np

from apocalipse_numerico.dados import (
    ANO_BASE,
    ANOS_RESUMO_PREVISAO,
    aplica_modelo,
    carregar_dados_mmq,
    df_erros,
    df_previsoes,
    df_resumo,
    salvar_saidas,
    texto_previsao,
    texto_resumo,
    ajusta_com_modelos
)
from apocalipse_numerico.exportar import anos_previsao, exportar_dataset, exportar_resumo, linhas_resumo
from apocalipse_numerico.tipos import Vetor

def main() -> None:
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    textos, erros, previsoes, resumos = [], [], [], []
    resumo_site, caminhos_site = [], []

    for nome, df in carregar_dados_mmq().items():
        y: Vetor = df["mass (gt)"].to_numpy()
        resultados = ajusta_com_modelos(df["t"].to_numpy(), y, df["mass_pos"].to_numpy())
        ultimo_ano = df["time"].iloc[-1]

        textos.append(texto_resumo(nome, y, resultados))
        textos.append(texto_previsao(nome, ultimo_ano, resultados, np.array(ANOS_RESUMO_PREVISAO, dtype=float)))
        erros.append(df_erros(nome, df, y, resultados))
        previsoes.append(df_previsoes(nome, df, y, resultados))
        resumos.append(df_resumo(nome, y, resultados))

        # CSVs que o site lê (site-manifesto/data)
        anos_prev = anos_previsao(ultimo_ano)
        ajustes = {modelo: ajuste for modelo, (_, ajuste) in resultados.items()}
        futuros = {
            modelo: aplica_modelo(modelo, coefs, anos_prev - ANO_BASE)
            for modelo, (coefs, _) in resultados.items()
        }
        caminhos_site.append(exportar_dataset(nome, df["time"].to_numpy(), y, anos_prev, ajustes, futuros))
        resumo_site += linhas_resumo(nome, y, resultados)

    texto = "\n".join(textos)
    print(texto)
    caminhos = salvar_saidas(timestamp, texto + "\n", erros, previsoes, resumos)
    caminhos += [*caminhos_site, exportar_resumo(resumo_site)]

    print("\nArquivos gerados:")
    for caminho in caminhos:
        print(f"  {caminho}")
