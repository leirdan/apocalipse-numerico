"""Método dos Mínimos Quadrados (MMQ) e modelos de ajuste."""
import numpy as np

def linear(x, a, b):
    return a * x + b


def logarithmic(x, a, b):
    return a * np.log(x) + b


def exponential(x, a, b):
    return np.exp(a * x + np.log(b))

def coef_a(x_val, y_val, n):
    sum_y = 0
    sum_x = 0
    square_x = 0
    sum_prod_xy = 0
    for i in range(n):
        square_x += pow((x_val[i]), 2)
        sum_x += x_val[i]
        sum_y += y_val[i]
        sum_prod_xy += (x_val[i]) * (y_val[i])
    square_sum_x = pow(sum_x, 2)
    above = n * sum_prod_xy - sum_y * sum_x
    bottom = n * square_x - square_sum_x
    return above / bottom

def coef_b(x_val, y_val, n):
    sum_y = 0
    sum_x = 0
    square_x = 0
    sum_prod_xy = 0
    for i in range(n):
        square_x += pow((x_val[i]), 2)
        sum_x += x_val[i]
        sum_prod_xy += (x_val[i]) * (y_val[i])
        sum_y += y_val[i]
    square_sum_x = pow(sum_x, 2)
    above = sum_x * sum_prod_xy - square_x * sum_y
    bottom = square_sum_x - n * square_x
    return above / bottom