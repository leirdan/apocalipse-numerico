# Introdução
<!-- Tópico do trab: 4. Analisar a relação entre o R² e cada curva ajustada.-->
O R² mede o quanto uma curva é condizente com os seus dados anteriores. Sobre a curva, estes são os possíveis resultados com esse cálculo.
    R² = 1: A curva passa por todos os pontos
    R² = 0: A curva não é melhor que a média
    R² = negativo: A curva é pior que a média 

Como o R² utiliza dados do próprio escopo, não necessariamente a previsão está certa (podem ter fatores novos não captados em anos posteriores). 
Para testar, faz-se o backtest.

- init.py: Código do backtest
- tabelas.py: A partir dos csvs gerados, tabela os dados para melhor visualização (e também para colocar aqui nesse markdown).
- gráficos.py: Faz gráfico.

---
# R² de cada curva ajustada
| Curva       | R² Antártica | R² Groenlândia | Comentários                                                         |   
|-------------|-------------:|---------------:| -------------------------------------------------------------------:|
| Linear      | 0,9479       | 0,9866         | A curva representa bem os dados                                     |
| Logarítmica | 0,9387       | 0,9856         | A curva representa bem os dados                                     |
| Quadrática  | 0,9513       | 0,9919         | Melhor representação                                                |
| Potência    | 0,4063       | 0,6087         | A curva não representa muito bem                                    |
| Exponencial | −0,0244      | 0,3792         | Antárica: Resultado pior que a média | Groelândia: Má representação |
| Geométrica  | −0,0244      | 0,3792         | Antárica: Resultado pior que a média | Groelândia: Má representação |

# Comparação entre o R² da série completa e do treinamento
| Curva       | Antártica (série completa) | Antártica (treino) | Groenlândia (série completa) | Groenlândia (treino) |
|-------------|--------------------------:|-------------------:|-----------------------------:|---------------------:|
| Linear      | 0,9479                    | 0,9475             | 0,9866                       | 0,9850               |
| Logarítmica | 0,9387                    | 0,9008             | 0,9856                       | 0,9733               |
| Quadrática  | 0,9513                    | 0,9649             | 0,9919                       | 0,9855               |

# Resultados do backtest
## Antártica
**Ajuste no treino (até 2020) e erro na previsão (2021 em diante)**
<!-- As tabelas saíram meio tortas então aqui eu ajustei na mão :P -->
<!-- Meu deus acho que o markdown ajusta automaticamente... Não sabia... -->
| Curva       | R² (treino) | MAE (teste) | RMSE (teste) | Erro no último ano | Posição R² | Posição MAE |
| ---         | ---:        | ---:        | ---:         | ---:               | :---:      | :---:       |
| linear      | 0,947       | 370,2       | 414,1        | -686,7             | 2º         | 2º          |
| logaritmica | 0,901       | 147,7       | 195,2        | -148,8             | 3º         | 1º          |
| quadratica  | 0,965       | 802,1       | 888,1        | -1.447,5           | 1º         | 3º          |
| exponencial | 0,111       | 8.902,4     | 9.931,0      | -18.229,4          | 5º         | 5º          |
| potencia    | 0,577       | 4.382,8     | 4.689,1      | -7.578,9           | 4º         | 4º          |
| geometrica  | 0,111       | 8.902,4     | 9.931,0      | -18.229,4          | 5º         | 5º          |

**MAE de teste para diferentes anos de corte**
| Curva       | corte 2016 | corte 2018 | corte 2020 | corte 2021 | corte 2022 |
| ---         | ---:       | ---:       | ---:       | ---:       | ---:       |
| linear      | 229,1      | 251,2      | 307,0      | 370,2      | 444,5      |
| logaritmica | 437,2      | 368,2      | 211,9      | 147,7      | 139,9      |
| quadratica  | 1.538,4    | 989,5      | 775,1      | 802,1      | 816,2      |
| exponencial | 32.289,3   | 20.228,7   | 11.417,8   | 8.902,4    | 7.339,0    |
| potencia    | 8.378,6    | 6.677,0    | 4.981,3    | 4.382,8    | 3.965,2    |
| geometrica  | 32.289,3  | 20.228,7    | 11.417,8   | 8.902,4    | 7.339,0    |

## Groenlândia
**Ajuste no treino (até 2020) e erro na previsão (2021 em diante)**

| Curva       | R² (treino) | MAE (teste) | RMSE (teste) | Erro no último ano | Posição R² | Posição MAE |
| ---         | ---:        | ---:        | ---:         | ---:               | :---:      | :---:       |
| linear      | 0,985       | 433,3       | 480,3        | -518,5             | 2º         | 3º          |
| logaritmica | 0,973       | 226,4       | 241,7        | 462,3              | 3º         | 1º          |
| quadratica  | 0,985       | 286,9       | 329,6        | -281,2             | 1º         | 2º          |
| exponencial | 0,172       | 11.902,8    | 12.933,5     | -21.961,2          | 6º         | 6º          |
| potencia    | 0,478       | 6.776,3     | 7.109,8      | -10.565,9          | 4º         | 4º          |
| geometrica  | 0,172       | 11.902,8    | 12.933,5     | -21.961,2          | 5º         | 5º          |

**MAE de teste para diferentes anos de corte**
| Curva       | corte 2016 | corte 2018 | corte 2020 | corte 2021 | corte 2022 |
| ---         | ---:       | ---:       | ---:       | ---:       | ---:       |
| linear      | 563,2      | 542,2      | 397,7      | 433,3      | 446,7      |
| logaritmica | 374,0      | 328,1      | 316,2      | 226,4      | 166,4      |
| quadratica  | 1.608,1    | 914,9      | 238,1      | 286,9      | 278,4      |
| exponencial | 45.988,9   | 28.640,8   | 15.496,9   | 11.902,8   | 9.649,2    |
| potencia    | 15.918,4   | 12.021,9   | 8.099,8    | 6.776,3    | 5.840,3    |
| geometrica  | 45.988,9   | 28.640,8   | 15.496,9   | 11.902,8   | 9.649,2    |

