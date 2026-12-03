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
    """Minimiza o erro em y (e não em ln(y)), partindo do `a` do ajuste linearizado"""
    n = len(x)
    a, _ = _ajuste_linear(x, np.log(y))
    # refina `a` com passos cada vez menores
    for passo in (1e-2, 1e-3, 1e-4, 1e-5):
        a = trial_to_reach_a(50, x, y, n, a, passo)
    return float(a), float(ep_coef_b(x, y, n, a))


def coef_potencia(x: Vetor, y: Vetor) -> Coef2:
    a, ln_b = _ajuste_linear(np.log(x), np.log(y))
    return a, float(np.exp(ln_b))


def coef_geometrica(x: Vetor, y: Vetor) -> Coef2:
    """b*a^x = b*e^(ln(a)*x): mesmo ajuste da exponencial, com a_geo = e^(a_exp)"""
    a_exp, b = coef_exponencial(x, y)
    return float(np.exp(a_exp)), b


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


# //////////////////////////////////////////////////////////////////////////////
# valores de 'b' (em módulo) e de 'a' para aproximação exponencial
# //////////////////////////////////////////////////////////////////////////////

'''
temos que usar módulos aqui; logo, o que podemos obter com
exp_case_coef_b é o ln do módulo de 'b', e assim obtemos 'b' (em módulo) com 
np.exp(exp_case_coef_b(x,y,n))
'''

def exp_case_coef_b(x_val, y_val, n):
  square_x=0.0
  square_sum_x=0.0
  sum_y=0.0
  sum_x=0.0
  sum_yx=0.0
  for i in range(n):
    square_x+=pow((x_val[i]), 2)
    sum_y+=np.log(abs(y_val[i]))
    sum_x+=x_val[i]
    sum_yx+=(np.log(abs(y_val[i])))*x_val[i]
    square_sum_x=pow(sum_x, 2)
  above=square_x*sum_y-sum_x*sum_yx
  bottom=n*square_x-square_sum_x
  return above/bottom


'''
o valor de 'a' não depende de conversão: basta alocar a=exp_case_coef_a(x,y,n)
'''
def exp_case_coef_a(x_val, y_val, n):
  square_x=0.0
  square_sum_x=0.0
  sum_y=0.0
  sum_x=0.0
  sum_yx=0.0
  for i in range(n):
    sum_yx+=(np.log(abs(y_val[i])))*x_val[i]
    sum_x+=x_val[i]
    sum_y+=np.log(abs(y_val[i]))
    square_x+=pow((x_val[i]), 2)
    square_sum_x=pow(sum_x, 2)
  above=n*sum_yx-sum_x*sum_y
  bottom=n*square_x-square_sum_x
  return above/bottom


# //////////////////////////////////////////////////////////////////////////////
# tentativa de chegar aos valores de 'a' e 'b' para aprox. exponencial
# //////////////////////////////////////////////////////////////////////////////

# pode ser útil em casos que 
# (1) busca-se uma precisão mais ok 
# (2) não queira usar conversões de sinal

def ep_coef_b(x_val, y_val, n, try_a):
  exp_y_arg_ax=0
  exp_arg_ax=0
  a=try_a
  for i in range(n):
    exp_y_arg_ax+=y_val[i]*np.exp(a*x_val[i])
    exp_arg_ax+=np.exp(2*a*x_val[i])
  above=exp_y_arg_ax
  bottom=exp_arg_ax
  return above/bottom

def exp_error_for_a(x_val, y_val, n, try_a):
  b=ep_coef_b(x_val, y_val, n, try_a)
  diff=0
  # fazemos um cálculo semelhante ao da SQREG:
  for i in range(n):
    r=b*np.exp(try_a*x_val[i])-y_val[i]
    diff+=r*r
  return diff


# tentativa de chegada em 'a'
# aplique um valor entre 0 e 1 para step
def trial_to_reach_a(numtrial, x_val, y_val, n, try_a, step):
  eps=np.power(10.0, -12)
  a=try_a
  b=ep_coef_b(x_val, y_val, n, try_a)

  for _ in range(numtrial):
    diff=exp_error_for_a(x_val, y_val, n, a)
    pra_cima=exp_error_for_a(x_val, y_val, n, a+step)
    pra_baixo=exp_error_for_a(x_val, y_val, n, a-step)

    if diff<eps:
      break
    elif pra_cima<pra_baixo:
      a=a+step # a é um valor que deve subir
    else:
      a=a-step # a é um valor que deve descer
  return a


# //////////////////////////////////////////////////////////////////////////////
# valores de 'b' (em módulo) e de 'a' para aproximação de potência
# //////////////////////////////////////////////////////////////////////////////

'''
Quanto ao valor de 'b': 

valor do numerador pode ser muito alto, a depender diferença da escala dos dados usados para x_i e 
y_i e, quando aplicado o somatório dos (ln(x_i))² isso pode se intensificar e, por sua vez, impedir
o uso do valor de b na função y=b*a^x. 

Nesse caso, recomenda-se usar a equação que vem da aprox. de potência: ln(|y|)=ln(|b|)+x*ln(|a|)
'''

def pot_case_coef_b(x_val, y_val, n):
  square_ln_x=0.0
  square_sum_x=0.0
  sum_ln_y=0.0
  sum_ln_x=0.0
  sum_ln_yx=0.0
  for i in range(n):
    square_ln_x+=pow(np.log(abs(x_val[i])),2)
    sum_ln_y+=np.log(abs(y_val[i]))
    sum_ln_x+=np.log(abs(x_val[i]))
    sum_ln_yx+=(np.log(abs(y_val[i])))*(np.log(abs(x_val[i])))
    square_sum_x=pow(sum_ln_x, 2)
  above=square_ln_x*sum_ln_y-sum_ln_x*sum_ln_yx
  bottom=n*square_ln_x-square_sum_x
  return above/bottom


def pot_case_coef_a(x_val, y_val, n):
  square_ln_x=0.0
  square_sum_x=0.0
  sum_ln_y=0.0
  sum_ln_x=0.0
  sum_ln_yx=0.0
  for i in range(n):
    sum_ln_yx+=(np.log(abs(y_val[i])))*(np.log(abs(x_val[i])))
    sum_ln_y+=np.log(abs(y_val[i]))
    sum_ln_x+=np.log(abs(x_val[i]))
    square_ln_x+=pow(np.log(abs(x_val[i])),2)
    square_sum_x=pow(sum_ln_x, 2)
  above=n*sum_ln_yx-sum_ln_y*sum_ln_x
  bottom=n*square_ln_x-square_sum_x
  return above/bottom



