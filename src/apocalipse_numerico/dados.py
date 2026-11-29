from pathlib import Path

import numpy as np
import pandas as pd

from apocalipse_numerico.tipos import Datasets, Vetor

# Valor usado no lugar de y = 0, já que ln(0) não existe
EPSILON_Y = 1e-2

# os anos passam a ser contados a partir de ANO_BASE para evitar underflow
# com o modelo da potência. 
ANO_BASE = 1990

PASTA_DADOS = Path(__file__).resolve().parents[2] / "data"

COLUNAS = ["time", "mass (gt)", "uncertainty (gt)"]

ARQUIVOS = {
    "antarctica": "antarctica_mass_200204_202609.txt",
    "greenland": "greenland_mass_200204_202609.txt",
}

def carregar_dados_mmq(pasta_origem: Path | str = PASTA_DADOS) -> Datasets:
    pasta_origem = Path(pasta_origem)
    datasets = {}

    for nome, arquivo in ARQUIVOS.items():
        caminho = pasta_origem / arquivo
        if caminho.exists():
            df = pd.read_csv(
                caminho,
                sep=r"\s+",
                comment="H",  # usando 'H' como critério pra identificar quais linhas são comentários
                names=COLUNAS,
                header=None,
            )
            # colunas adicionais para preservar a informação original
            df["t"] = deslocar_tempo(df["time"].to_numpy())  # t = ano - ANO_BASE
            df["mass_pos"] = positivar(df["mass (gt)"].to_numpy())  # y > 0 para os modelos em ln(y)
            datasets[nome] = df
            print(f"Dados de '{nome}' carregados com sucesso! Total de linhas: {len(df)}")
        else:
            print(f"Aviso: Arquivo {caminho} não encontrado.")

    return datasets


def positivar(y: Vetor) -> Vetor:
    """Transforma as massas em valores > 0 para os modelos em ln(y): usa |y| e troca y = 0 por EPSILON_Y"""
    abs_y = np.abs(y)
    return np.where(abs_y == 0, EPSILON_Y, abs_y)

def deslocar_tempo(x: Vetor) -> Vetor:
    """Transforma o ano decimal em tempo decorrido desde ANO_BASE"""
    return x - ANO_BASE
