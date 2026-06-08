// ============================================================
// ROTAS DE AUTENTICAÇÃO
// Define os endpoints públicos relacionados ao login.
// Prefixo base registrado em index.js: /api/v1/auth
// ============================================================

import { Router } from "express";                    // Router é um mini-app do Express para agrupar rotas
import { login } from '../controllers/authController.js'; // Importa o handler de login

const router = Router(); // Cria uma instância isolada de roteador

// POST /api/v1/auth/login
// Rota pública (sem autenticação) — recebe email e senha, retorna um token JWT
router.post('/login', login);

export default router; // Exporta o roteador para ser usado em index.js