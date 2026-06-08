// ============================================================
// MIDDLEWARE DE AUTENTICAÇÃO
// Protege rotas que exigem que o usuário esteja logado.
// Verifica se a requisição contém um token JWT válido.
// Se o token for válido, injeta os dados do usuário em req.user
// e passa para o próximo middleware/controller via next().
// Caso contrário, bloqueia a requisição com status 401.
// ============================================================

import jwt from 'jsonwebtoken'; // Biblioteca para verificar tokens JWT
 
// Middleware que pode ser aplicado a qualquer rota que precise de autenticação
export function authenticate(req, res, next) {
  // 1. Lê o header Authorization da requisição
  //    Formato esperado: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  const authHeader = req.headers['authorization'];
 
  // 2. Extrai somente o token, ignorando o prefixo "Bearer "
  //    authHeader.split(' ') → ["Bearer", "eyJ..."]
  //    [1] → pega o segundo elemento (o token em si)
  const token = authHeader && authHeader.split(' ')[1];
 
  // 3. Se nenhum token foi enviado, bloqueia a requisição imediatamente.
  //    O 'return' é obrigatório para evitar que o código continue executando.
  if (!token) {
    return res.status(401).json({ erro: 'Token não fornecido' });
  }
 
  // 4. Verifica a assinatura e a validade do token com a chave secreta
  try {
    // jwt.verify() lança um erro se o token for inválido ou expirado
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Injeta o payload decodificado em req.user para uso nos controllers
    // Ex: req.user.userId contém o ID do usuário logado
    req.user = payload;
    next(); // Token válido — continua para o próximo middleware ou controller
  } catch (err) {
    // Token inválido (assinatura incorreta) ou expirado
    return res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
}
