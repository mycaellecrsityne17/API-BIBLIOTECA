const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// Força o navegador a abrir o index.html ao entrar na página inicial
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const livros = [
    { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis' },
    { id: 2, titulo: '1984', autor: 'George Orwell' }
];

app.get('/livros', (req, res) => {
    res.json(livros);
});

app.post('/livros', (req, res) => {
    const novoLivro = req.body;
    livros.push(novoLivro);
    res.status(201).json(novoLivro);
});

// Mudamos para 3001 para não dar conflito com o servidor antigo
app.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});