const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const FRASES_FILE = path.join(__dirname, 'frases.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Inicializar arquivo de frases se não existir
if (!fs.existsSync(FRASES_FILE)) {
  fs.writeFileSync(FRASES_FILE, JSON.stringify([], null, 2));
}

// Função auxiliar para ler frases
function lerFrases() {
  try {
    const data = fs.readFileSync(FRASES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Erro ao ler frases:', error);
    return [];
  }
}

// Função auxiliar para salvar frases
function salvarFrases(frases) {
  try {
    fs.writeFileSync(FRASES_FILE, JSON.stringify(frases, null, 2));
    return true;
  } catch (error) {
    console.error('Erro ao salvar frases:', error);
    return false;
  }
}

// Rota para obter uma frase motivacional aleatória
app.get('/api/frase', (req, res) => {
  const frases = lerFrases();
  
  if (frases.length === 0) {
    return res.status(404).json({ 
      erro: 'Nenhuma frase encontrada. Adicione frases primeiro.' 
    });
  }
  
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  res.json(fraseAleatoria);
});

// Rota para obter todas as frases
app.get('/api/frases', (req, res) => {
  const frases = lerFrases();
  res.json(frases);
});

// Rota para adicionar uma nova frase
app.post('/api/frases', (req, res) => {
  const { texto, autor } = req.body;
  
  if (!texto || texto.trim() === '') {
    return res.status(400).json({ erro: 'O texto da frase é obrigatório' });
  }
  
  const frases = lerFrases();
  const novaFrase = {
    id: Date.now().toString(),
    texto: texto.trim(),
    autor: autor ? autor.trim() : 'Anônimo'
  };
  
  frases.push(novaFrase);
  
  if (salvarFrases(frases)) {
    res.status(201).json(novaFrase);
  } else {
    res.status(500).json({ erro: 'Erro ao salvar a frase' });
  }
});

// Rota para atualizar uma frase
app.put('/api/frases/:id', (req, res) => {
  const { id } = req.params;
  const { texto, autor } = req.body;
  
  if (!texto || texto.trim() === '') {
    return res.status(400).json({ erro: 'O texto da frase é obrigatório' });
  }
  
  const frases = lerFrases();
  const index = frases.findIndex(f => f.id === id);
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Frase não encontrada' });
  }
  
  frases[index].texto = texto.trim();
  frases[index].autor = autor ? autor.trim() : frases[index].autor;
  
  if (salvarFrases(frases)) {
    res.json(frases[index]);
  } else {
    res.status(500).json({ erro: 'Erro ao atualizar a frase' });
  }
});

// Rota para deletar uma frase
app.delete('/api/frases/:id', (req, res) => {
  const { id } = req.params;
  const frases = lerFrases();
  const frasesFiltradas = frases.filter(f => f.id !== id);
  
  if (frases.length === frasesFiltradas.length) {
    return res.status(404).json({ erro: 'Frase não encontrada' });
  }
  
  if (salvarFrases(frasesFiltradas)) {
    res.json({ mensagem: 'Frase deletada com sucesso' });
  } else {
    res.status(500).json({ erro: 'Erro ao deletar a frase' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📝 Acesse http://localhost:${PORT} para gerenciar as frases`);
});

