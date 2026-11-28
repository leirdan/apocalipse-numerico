from pathlib import Path

import pandas as pd

PASTA_ASSETS = Path(__file__).resolve().parents[2] / "assets"

COLUNAS = ["time", "mass (gt)", "uncertainty (gt)"]

ARQUIVOS = {
    "antarctica": "antarctica_mass_200204_202609.txt",
    "greenland": "greenland_mass_200204_202609.txt",
}


def carregar_dados_mmq(pasta_origem: Path | str = PASTA_ASSETS) -> dict[str, pd.DataFrame]:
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
            datasets[nome] = df
            print(f"Dados de '{nome}' carregados com sucesso! Total de linhas: {len(df)}")
        else:
            print(f"Aviso: Arquivo {caminho} não encontrado.")

    return datasets
