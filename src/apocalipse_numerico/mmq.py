# Algoritmos e modelos do Método dos Mínimos Quadrados
import numpy as np

from apocalipse_numerico.sistemas_lineares import gauss_elim

# Os modelos abaixos devem receber os parâmetros _a_ e _b_ já calculados
# conforme sua natureza; i.e., ao chamar `potencia`, _a_ e _b_ devem ser retornados
# de `coef_potencia`
# Todos os modelos estão na forma linear

def linear(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * x + b

def logaritmica(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * np.log(x) + b

def exponencial(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * x + np.log(b)

def potencia(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * np.log(x) + np.log(b)

def geometrica(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return np.log(a) * x + np.log(b)

def quadratica(x: np.ndarray, a: float, b: float, c: float) -> np.ndarray:
    return a * x**2 + b * x + c

def _tabelamento(x: np.ndarray, y: np.ndarray) -> tuple[int, float, float, float, float]:
    """Calcula (n, sum{x}, sum{y}, sum{x^2}, sum{x times y})"""
    return len(x), x.sum(), y.sum(), np.dot(x, x), np.dot(x, y)

def _ajusta_linearmente(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    """Ajuste Y = A*X + B por MMQ"""
    n, sum_x, sum_y, square_x, sum_prod_xy = _tabelamento(x, y)
    bottom = n * square_x - sum_x**2
    a = (n * sum_prod_xy - sum_y * sum_x) / bottom
    b = (square_x * sum_y - sum_x * sum_prod_xy) / bottom
    return float(a), float(b)


def coef_a(x: np.ndarray, y: np.ndarray) -> float:
    """Coeficiente angular da reta y = a*x + b ajustada por MMQ."""
    return _ajusta_linearmente(x, y)[0]

def coef_b(x: np.ndarray, y: np.ndarray) -> float:
    """Coeficiente linear da reta y = a*x + b ajustada por MMQ."""
    return _ajusta_linearmente(x, y)[1]


def coef_linear(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    return _ajusta_linearmente(x, y)


def coef_logaritmica(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    return _ajusta_linearmente(np.log(x), y)


def coef_exponencial(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    a, ln_b = _ajusta_linearmente(x, np.log(y))
    return a, float(np.exp(ln_b))


def coef_potencia(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    a, ln_b = _ajusta_linearmente(np.log(x), np.log(y))
    return a, float(np.exp(ln_b))


def coef_geometrica(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    ln_a, ln_b = _ajusta_linearmente(x, np.log(y))
    return float(np.exp(ln_a)), float(np.exp(ln_b))


def coef_quadratica(x: np.ndarray, y: np.ndarray) -> tuple[float, float, float]:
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

def sq_res(g_x: np.ndarray, y: np.ndarray) -> float:
    return np.sum(np.pow(y - g_x, 2))

def sq_tot(y: np.ndarray) -> float:
    return np.sum(np.pow(y - y.mean(), 2))

def r2(g_x: np.ndarray, y: np.ndarray) -> float:
    """Cálculo da precisão da regressão com base na métrica do R^2. A fórmula usada é a 1 - SQRes / SQTot"""
    return 1 - sq_res(g_x, y) / sq_tot(y)