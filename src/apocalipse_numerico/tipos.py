"""Aliases de tipos usados no projeto, para dar significado às assinaturas."""
from collections.abc import Callable

import numpy as np
import numpy.typing as npt
import pandas as pd

# Vetor genérico de números de ponto flutuante
type Vetor = npt.NDArray[np.float64]

# Coeficientes de um modelo
type Coeficientes = tuple[float, ...]

# Aplica uma função linearizada a um vetor com coeficientes e retorna o resultado
type Modelo = Callable[[Vetor, Coeficientes], Vetor]

# Aplica o ajuste linear dados os vetores X e Y e devolve A e B
type FuncaoAjuste = Callable[[Vetor, Vetor], Coeficientes]

# Tripla que guarda o modelo, a função de ajuste e se o modelo é ajustado em ln(y)
type DefinicaoModelo = tuple[Modelo, FuncaoAjuste, bool]

# Dupla que guarda o resultado do ajuste, sendo os coeficientes encontrados e o vetor g(x) do modelo
type Ajuste = tuple[Coeficientes, Vetor]

# {nome do modelo: ajuste}
type Resultados = dict[str, Ajuste]

# {nome do dataset: dados carregados}
type Datasets = dict[str, pd.DataFrame]
