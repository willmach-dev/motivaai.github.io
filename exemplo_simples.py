"""
Exemplo simples e direto de como usar a API
"""

import requests
import random

# URL do seu GitHub Pages
URL = "https://willmach-dev.github.io/motivaai.github.io/frases.json"

# Buscar frases
response = requests.get(URL)
frases = response.json()

# Selecionar uma frase aleatória
frase = random.choice(frases)

# Exibir
print(f'"{frase["texto"]}"')
print(f'— {frase["autor"]}')

