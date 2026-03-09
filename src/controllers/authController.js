const jwt = require('jsonwebtoken');

// Usuário fixo para demonstração (em produção viria do banco)
const MOCK_USER = {
  id: 1,
  username: 'admin',
  password: '1234',
};

/**
 * POST /auth/login
 * Recebe username e password, retorna um token JWT.
 */
function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username e password são obrigatórios.' });
  }

  // Valida as credenciais
  if (username !== MOCK_USER.username || password !== MOCK_USER.password) {
    return res.status(401).json({ error: 'Credenciais inválidas.' });
  }

  // Gera o token JWT com validade de 1 hora
  const token = jwt.sign(
    { id: MOCK_USER.id, username: MOCK_USER.username },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  return res.status(200).json({
    message: 'Login realizado com sucesso!',
    token,
  });
}

module.exports = { login };