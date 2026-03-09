const jwt = require('jsonwebtoken');

/**
 * Middleware que verifica se o token JWT é válido.
 * Deve ser usado nas rotas que precisam de autenticação.
 */
function authMiddleware(req, res, next) {
  // O token vem no header: Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Pega só o token após "Bearer"

  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Adiciona os dados do usuário na requisição
    next(); // Libera para o próximo middleware/controller
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido ou expirado.' });
  }
}

module.exports = authMiddleware;