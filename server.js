const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const SENHA = process.env.ADMIN_PASSWORD || 'luneta123';
const CATEGORIAS = ['Tutoriais', 'Dicas', 'Notícias', 'Artigos'];

app.use(express.json({ limit: '200kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Lista de publicações (com busca e filtro por categoria)
app.get('/api/posts', (req, res) => {
  const { categoria, q } = req.query;
  let sql = 'SELECT id, titulo, resumo, categoria, autor, criado_em FROM posts WHERE 1=1';
  const params = [];
  if (categoria && CATEGORIAS.includes(categoria)) { sql += ' AND categoria = ?'; params.push(categoria); }
  if (q) { sql += ' AND (titulo LIKE ? OR resumo LIKE ? OR conteudo LIKE ?)'; params.push(`%${q}%`, `%${q}%`, `%${q}%`); }
  sql += ' ORDER BY criado_em DESC, id DESC';
  res.json(db.prepare(sql).all(...params));
});

// Publicação completa
app.get('/api/posts/:id', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return res.status(404).json({ erro: 'Publicação não encontrada.' });
  res.json(post);
});

// Criar publicação (área do autor, protegida por senha)
app.post('/api/posts', (req, res) => {
  if (req.get('x-admin-password') !== SENHA) return res.status(401).json({ erro: 'Senha do autor incorreta.' });
  const { titulo, resumo, categoria, autor, conteudo } = req.body || {};
  const erros = [];
  if (!titulo || titulo.trim().length < 5) erros.push('O título precisa ter pelo menos 5 caracteres.');
  if (!resumo || resumo.trim().length < 10) erros.push('O resumo precisa ter pelo menos 10 caracteres.');
  if (!CATEGORIAS.includes(categoria)) erros.push('Escolha uma categoria válida.');
  if (!autor || autor.trim().length < 2) erros.push('Informe o nome do autor.');
  if (!conteudo || conteudo.trim().length < 50) erros.push('O conteúdo precisa ter pelo menos 50 caracteres.');
  if (erros.length) return res.status(400).json({ erro: erros.join(' ') });
  const info = db.prepare('INSERT INTO posts (titulo, resumo, categoria, autor, conteudo) VALUES (?, ?, ?, ?, ?)')
    .run(titulo.trim(), resumo.trim(), categoria, autor.trim(), conteudo.trim());
  res.status(201).json({ id: info.lastInsertRowid });
});

app.listen(PORT, () => console.log(`Luneta rodando em http://localhost:${PORT}`));
