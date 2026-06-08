// ============================================================
// CONTROLLER DE AUTENTICAÇÃO
// Responsável por tratar a lógica de login e geração de tokens JWT.
// ============================================================

import jwt from 'jsonwebtoken'; // Biblioteca para criar e verificar tokens JWT

// Array em memória — simula um banco de dados de usuários.
// Em produção, esses dados viriam de um banco real (ex: PostgreSQL, MongoDB).
// ATENÇÃO: senhas nunca devem ser armazenadas em texto puro em produção;
// use bcrypt ou outra biblioteca de hashing.
const usuarios = [
  { id: 1, email: 'ana@devlog.com', senha: '123456' },
  { id: 2, email: 'bob@devlog.com', senha: 'abcdef' },
];
 
// Função de login — handler da rota POST /api/v1/auth/login
export function login(req, res) {
  // Extrai email e senha do corpo da requisição (req.body)
  const { email, senha } = req.body;
 
  // Busca o usuário pelo email dentro do array de usuários
  const usuario = usuarios.find(u => u.email === email);
 
  // Retorna a mesma mensagem tanto para email não encontrado quanto para senha errada.
  // Isso evita expor qual dado está incorreto (boa prática de segurança).
  if (!usuario || usuario.senha !== senha) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }
 
  // Gera o token JWT com o ID do usuário no payload (dados públicos do token).
  // O token é assinado com a chave secreta JWT_SECRET definida no .env.
  // { expiresIn: '1d' } define que o token expira em 1 dia.
  const token = jwt.sign(
    { userId: usuario.id },     // Payload: dados que serão embutidos no token
    process.env.JWT_SECRET,     // Chave secreta para assinar o token (nunca expor!)
    { expiresIn: '1d' }         // Tempo de expiração do token
  );
 
  // Retorna o token para o cliente — ele deverá enviá-lo nas próximas requisições
  res.json({ token });
}
