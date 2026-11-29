# Algoritmos e modelos do Método dos Mínimos Quadrados
import numpy as np

from apocalipse_numerico.sistemas_lineares import gauss_elim
from apocalipse_numerico.tipos import Vetor

type Coef2 = tuple[float, float]
type Coef3 = tuple[float, float, float]

# Os modelos abaixos devem receber os parâmetros _a_ e _b_ já calculados
# conforme sua natureza; i.e., ao chamar `potencia`, _a_ e _b_ devem ser retornados
# de `coef_potencia`
# Todos os modelos estão na forma linear
def linear(x: Vetor, a: float, b: float) -> Vetor:
    return a * x + b

def logaritmica(x: Vetor, a: float, b: float) -> Vetor:
    return a * np.log(x) + b

def exponencial(x: Vetor, a: float, b: float) -> Vetor:
    return a * x + np.log(b)

def potencia(x: Vetor, a: float, b: float) -> Vetor:
    return a * np.log(x) + np.log(b)

def geometrica(x: Vetor, a: float, b: float) -> Vetor:
    return np.log(a) * x + np.log(b)

def quadratica(x: Vetor, a: float, b: float, c: float) -> Vetor:
    return a * x**2 + b * x + c

def _tabelamento(x: Vetor, y: Vetor) -> tuple[int, float, float, float, float]:
    """Calcula (n, sum{x}, sum{y}, sum{x^2}, sum{x times y})"""
    return len(x), x.sum(), y.sum(), np.dot(x, x), np.dot(x, y)

def _ajuste_linear(x: Vetor, y: Vetor) -> tuple[float, float]:
    """Calcula Y = A*X + B por MMQ"""
    n, sum_x, sum_y, square_x, sum_prod_xy = _tabelamento(x, y)
    bottom = n * square_x - sum_x**2
    a = (n * sum_prod_xy - sum_y * sum_x) / bottom
    b = (square_x * sum_y - sum_x * sum_prod_xy) / bottom
    return float(a), float(b)

def coef_a(x: Vetor, y: Vetor) -> float:
    return _ajuste_linear(x, y)[0]

def coef_b(x: Vetor, y: Vetor) -> float:
    return _ajuste_linear(x, y)[1]


def coef_linear(x: Vetor, y: Vetor) -> Coef2:
    return _ajuste_linear(x, y)


def coef_logaritmica(x: Vetor, y: Vetor) -> Coef2:
    return _ajuste_linear(np.log(x), y)


def coef_exponencial(x: Vetor, y: Vetor) -> Coef2:
    a, ln_b = _ajuste_linear(x, np.log(y))
    return a, float(np.exp(ln_b))


def coef_potencia(x: Vetor, y: Vetor) -> Coef2:
    a, ln_b = _ajuste_linear(np.log(x), np.log(y))
    return a, float(np.exp(ln_b))


def coef_geometrica(x: Vetor, y: Vetor) -> Coef2:
    ln_a, ln_b = _ajuste_linear(x, np.log(y))
    return float(np.exp(ln_a)), float(np.exp(ln_b))


def coef_quadratica(x: Vetor, y: Vetor) -> Coef3:
    # Montando os somatórios do sistema linear
    s = [np.sum(x**k) for k in range(5)]
    t = [np.dot(x**k, y) for k in range(3)]

    m_a = np.array([
        [s[4], s[3], s[2]],
        [s[3], s[2], s[1]],
        [s[2], s[1], s[0]],
    ])
    m_b = np.array([t[2], t[1], t[0]])

    a, b, c = gauss_elim(m_a, m_b)
    return float(a), float(b), float(c)

def sq_res(g_x: Vetor, y: Vetor) -> float:
    return np.sum(np.pow(y - g_x, 2))

def sq_tot(y: Vetor) -> float:
    return np.sum(np.pow(y - y.mean(), 2))

def r2(g_x: Vetor, y: Vetor) -> float:
    """Cálculo da precisão da regressão com base na métrica do R^2. A fórmula usada é a 1 - SQRes / SQTot"""
    return 1 - sq_res(g_x, y) / sq_tot(y)