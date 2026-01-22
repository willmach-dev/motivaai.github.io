# 💪 API de Frases Motivacionais

Uma API simples e elegante para gerenciar e obter frases motivacionais aleatórias. **Funciona perfeitamente no GitHub Pages!**

## 🚀 Funcionalidades

- ✅ Página visual bonita exibindo frases motivacionais
- ✅ Obter uma frase aleatória via API (JSON)
- ✅ Documentação de como usar a API na própria página
- ✅ Armazenamento em arquivo JSON
- ✅ **100% compatível com GitHub Pages** (sem necessidade de servidor)

## 🌐 GitHub Pages

Este projeto foi desenvolvido para funcionar no GitHub Pages! Basta fazer o deploy:

1. Faça push do código para o GitHub
2. Vá em **Settings** > **Pages**
3. Selecione a branch `main` (ou `master`)
4. Selecione a pasta `/ (root)`
5. Salve e aguarde alguns minutos

Acesse: `https://willmach-dev.github.io/motivaai.github.io/`

### Páginas Disponíveis

- **`index.html`** - Página principal visual com frase motivacional e documentação da API
- **`api.html`** - Endpoint visual que retorna JSON de uma frase aleatória
- **`admin.html`** - Página de administração (apenas para visualização local, não publicada)

### Como usar a API

A página principal (`index.html`) já mostra exemplos de como usar a API. O endpoint é:

```
GET https://willmach-dev.github.io/motivaai.github.io/frases.json
```

Retorna um array JSON com todas as frases. Selecione uma aleatória no seu código.

## 📦 Instalação Local (Opcional)

Se quiser testar localmente com servidor Node.js:

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 🎯 Como Usar

### Acessar a interface web

- **GitHub Pages**: `https://seu-usuario.github.io/Motivaai/`
- **Local**: `http://localhost:3000`

### Endpoints da API (GitHub Pages)

#### Obter uma frase aleatória

**Método 1 - Via api.html:**
```
GET https://seu-usuario.github.io/Motivaai/api.html
```

**Método 2 - Via JavaScript:**
```javascript
fetch('frases.json')
  .then(r => r.json())
  .then(frases => {
    const frase = frases[Math.floor(Math.random() * frases.length)];
    console.log(frase);
  });
```

**Método 3 - Usando api.js:**
```javascript
obterFraseAleatoria().then(frase => console.log(frase));
```

**Resposta (JSON):**
```json
{
  "id": "1",
  "texto": "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
  "autor": "Robert Collier"
}
```

#### Obter todas as frases
```
GET https://seu-usuario.github.io/Motivaai/frases.json
```

## 📝 Exemplo de Uso

### Usando Python

**Instalação:**
```bash
pip install requests
```

**Exemplo simples:**
```python
import requests
import random

# Buscar frases do GitHub Pages
url = "https://willmach-dev.github.io/motivaai.github.io/frases.json"
response = requests.get(url)
frases = response.json()

# Selecionar uma frase aleatória
frase = random.choice(frases)

# Exibir
print(f'"{frase["texto"]}"')
print(f'— {frase["autor"]}')
```

**Exemplo completo (veja `exemplo_python.py`):**
```python
from exemplo_python import obter_frase_aleatoria, exibir_frase

# Obter uma frase aleatória
frase = obter_frase_aleatoria("https://willmach-dev.github.io/motivaai.github.io")
exibir_frase(frase)
```

### Usando JavaScript (Fetch) - GitHub Pages

```javascript
// Obter frase aleatória
fetch('https://willmach-dev.github.io/motivaai.github.io/frases.json')
  .then(response => response.json())
  .then(frases => {
    const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
    console.log(fraseAleatoria.texto);
    console.log('—', fraseAleatoria.autor);
  });

// Ou usando api.js
<script src="https://willmach-dev.github.io/motivaai.github.io/api.js"></script>
<script>
  obterFraseAleatoria()
    .then(frase => {
      document.body.innerHTML = `
        <h1>${frase.texto}</h1>
        <p>— ${frase.autor}</p>
      `;
    });
</script>
```

### Usando cURL

```bash
# Obter todas as frases
curl https://willmach-dev.github.io/motivaai.github.io/frases.json

# Com jq para selecionar uma aleatória (requer jq instalado)
curl -s https://willmach-dev.github.io/motivaai.github.io/frases.json | jq -r '.[] | select(.id == (.[] | .id | tostring | split("") | map(tonumber) | add % length | tostring))'
```

## 🗂️ Estrutura do Projeto

```
Motivaai/
├── index.html         # Página principal visual (GitHub Pages)
├── api.html           # Endpoint visual da API (GitHub Pages)
├── admin.html         # Página de admin (não publicada)
├── api.js             # Biblioteca JavaScript da API
├── frases.json        # Banco de dados (JSON) das frases
├── exemplo_python.py  # Exemplos de uso em Python
├── exemplo_simples.py # Exemplo simples em Python
├── server.js          # Servidor Express (opcional, para local)
├── package.json       # Dependências do projeto (opcional)
└── README.md          # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML/CSS/JavaScript** - Interface web e API client-side
- **JSON** - Armazenamento de dados
- **Node.js/Express** - Servidor local (opcional)

## 📄 Licença

ISC

