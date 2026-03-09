const { Pool } = require('pg');
require('dotenv').config();

// Pool gerencia múltiplas conexões simultâneas ao banco
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Testa a conexão ao iniciar
pool.connect((err) => {
  if (err) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', err.message);
  } else {
    console.log('✅ Conectado ao PostgreSQL com sucesso!');
  }
});

module.exports = pool;