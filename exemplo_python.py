"""
Exemplo de como consumir a API de Frases Motivacionais no Python
URL: https://willmach-dev.github.io/motivaai.github.io/
"""

import requests
import random
import json


def obter_frase_aleatoria(url_base="https://willmach-dev.github.io/motivaai.github.io"):
    """
    Obtém uma frase motivacional aleatória da API.
    
    Args:
        url_base (str): URL base do GitHub Pages
        
    Returns:
        dict: Dicionário com a frase, contendo 'id', 'texto' e 'autor'
    """
    try:
        # Carregar todas as frases do JSON
        response = requests.get(f"{url_base}/frases.json")
        response.raise_for_status()  # Levanta exceção se houver erro HTTP
        
        frases = response.json()
        
        if not frases:
            raise ValueError("Nenhuma frase encontrada no arquivo")
        
        # Selecionar uma frase aleatória
        frase_aleatoria = random.choice(frases)
        
        return frase_aleatoria
        
    except requests.exceptions.RequestException as e:
        raise Exception(f"Erro ao fazer requisição: {e}")
    except json.JSONDecodeError as e:
        raise Exception(f"Erro ao decodificar JSON: {e}")


def obter_todas_frases(url_base="https://willmach-dev.github.io/motivaai.github.io"):
    """
    Obtém todas as frases disponíveis.
    
    Args:
        url_base (str): URL base do GitHub Pages
        
    Returns:
        list: Lista com todas as frases
    """
    try:
        response = requests.get(f"{url_base}/frases.json")
        response.raise_for_status()
        
        return response.json()
        
    except requests.exceptions.RequestException as e:
        raise Exception(f"Erro ao fazer requisição: {e}")
    except json.JSONDecodeError as e:
        raise Exception(f"Erro ao decodificar JSON: {e}")


def exibir_frase(frase):
    """
    Exibe uma frase formatada de forma bonita.
    
    Args:
        frase (dict): Dicionário com a frase
    """
    print(f'\n💪 "{frase["texto"]}"')
    print(f'   — {frase["autor"]}\n')


# Exemplo de uso básico
if __name__ == "__main__":
    print("=" * 60)
    print("API de Frases Motivacionais - Exemplo Python")
    print("=" * 60)
    
    # Exemplo 1: Obter uma frase aleatória
    print("\n📌 Exemplo 1: Obter uma frase aleatória")
    print("-" * 60)
    try:
        frase = obter_frase_aleatoria()
        exibir_frase(frase)
        print(f"ID da frase: {frase['id']}")
    except Exception as e:
        print(f"❌ Erro: {e}")
    
    # Exemplo 2: Obter todas as frases
    print("\n📌 Exemplo 2: Obter todas as frases")
    print("-" * 60)
    try:
        todas_frases = obter_todas_frases()
        print(f"Total de frases disponíveis: {len(todas_frases)}")
        
        # Mostrar algumas frases
        print("\nPrimeiras 3 frases:")
        for i, frase in enumerate(todas_frases[:3], 1):
            print(f"\n{i}. {frase['texto']}")
            print(f"   — {frase['autor']}")
            
    except Exception as e:
        print(f"❌ Erro: {e}")
    
    # Exemplo 3: Usar em uma função/classe
    print("\n📌 Exemplo 3: Usar em uma classe")
    print("-" * 60)
    
    class GeradorFrases:
        """Classe para gerenciar frases motivacionais."""
        
        def __init__(self, url_base="https://willmach-dev.github.io/motivaai.github.io"):
            self.url_base = url_base
            self._frases_cache = None
        
        def carregar_frases(self):
            """Carrega todas as frases (com cache)."""
            if self._frases_cache is None:
                self._frases_cache = obter_todas_frases(self.url_base)
            return self._frases_cache
        
        def obter_frase(self):
            """Obtém uma frase aleatória."""
            frases = self.carregar_frases()
            return random.choice(frases)
        
        def obter_frase_por_id(self, frase_id):
            """Obtém uma frase específica pelo ID."""
            frases = self.carregar_frases()
            for frase in frases:
                if frase['id'] == str(frase_id):
                    return frase
            return None
    
    # Usar a classe
    gerador = GeradorFrases()
    frase = gerador.obter_frase()
    exibir_frase(frase)
    
    print("=" * 60)

