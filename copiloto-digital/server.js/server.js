// 1. IMPORTS E CONFIGURAÇÕES BÁSICAS
const sqlite = require("sqlite3").verbose(); // (ou 'sqlite3')
const path = require("path");
const express = require("express");
const app = express();
const PORT = 3000;

// Configuração do Banco de Dados (Exemplo)
// const db = new sqlite.Database("copiloto.db");
// db.run("CREATE TABLE IF NOT EXISTS respostas (id INTEGER PRIMARY KEY, texto TEXT)");


// 2. MIDDLEWARE (Configurações do Express)
// Para servir arquivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '..'))); // A pasta onde estão os arquivos index.html, style.css, etc. (Ajuste o caminho se necessário)
app.use(express.json()); // Para aceitar requisições com corpo JSON


// 3. DEFINIÇÃO DAS ROTAS (app.get, app.post, etc.)

// Rota de Salvar (POST)
app.post("/salvar", (req, res) => {
    // ... Lógica para salvar dados no SQLite
    res.send({ status: "Salvo com sucesso" });
});

// Rota principal (Página inicial - GET /)
app.get('/', (req, res) => {
    // Isso deve enviar o seu arquivo 'index.html'
    res.sendFile(path.join(__dirname, 'index.html')); 
});

// Outras rotas (se existirem)
// app.get('/dados', (req, res) => { ... });


// 4. INICIA O SERVIDOR (Deve ser a ÚLTIMA coisa a acontecer)
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});