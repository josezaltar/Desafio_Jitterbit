require('dotenv').config();
const express = require('express');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para interpretar JSON no body das requisições
app.use(express.json());

// Registra as rotas de pedido no prefixo /order
app.use('/order', orderRoutes);

// Rota raiz para checar se o servidor está vivo
app.get('/', (req, res) => {
  res.json({ message: '🚀 Orders API rodando!' });
});

// Middleware global de erro (captura qualquer erro não tratado)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo deu errado!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});