// ============================================================
// ROTAS DE PROJETOS
// Define os endpoints do CRUD de projetos.
// Prefixo base registrado em index.js: /api/v1/projects
//
// Algumas rotas são públicas e outras exigem autenticação.
// A cadeia de middlewares é executada da esquerda para a direita:
//   authenticate → validateProject → controller
// ============================================================

import { Router } from "express";
// Importa todos os handlers do controller de projetos
import { list, create, getById, update, remove } from '../controllers/projectController.js';
// Middleware que valida os campos do corpo da requisição
import { validateProject } from '../middlewares/validateProject.js';
// Middleware que verifica se o token JWT é válido
import { authenticate } from "../middlewares/authenticate.js";

const router = Router(); // Cria uma instância isolada de roteador

// GET /api/v1/projects
// Rota pública — lista todos os projetos sem exigir autenticação
router.get('/', list);

// POST /api/v1/projects
// Rota protegida — cria um novo projeto
// Fluxo: authenticate (verifica token) → validateProject (valida body) → create
router.post('/', authenticate, validateProject, create);

// GET /api/v1/projects/:id
// Rota pública — busca um único projeto pelo ID passado na URL
router.get('/:id', getById);

// PATCH /api/v1/projects/:id
// Rota protegida — atualiza parcialmente um projeto existente
// Fluxo: authenticate → validateProject → update
router.patch('/:id', authenticate, validateProject, update);

// DELETE /api/v1/projects/:id
// Rota protegida — remove um projeto pelo ID
// Não precisa de validateProject pois não há body a validar
router.delete('/:id', authenticate, remove);

export default router; // Exporta o roteador para ser usado em index.js