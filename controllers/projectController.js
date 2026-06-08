// ============================================================
// CONTROLLER DE PROJETOS
// Responsável por receber as requisições HTTP, chamar os serviços
// adequados e devolver a resposta ao cliente.
// Não contém regras de negócio — apenas orquestra o fluxo.
// ============================================================

// Importa todas as funções de negócio da camada de serviços
import { listProjects, createProject, getProjectById, updateProject, deleteProject}
 from '../services/projectServices.js'

// Lista todos os projetos — GET /api/v1/projects
// Chama o serviço e retorna os projetos com o total de registros.
export async function list(req, res, next) {
    try {
        const projects = listProjects();
        res.json({ projects, total: projects.length });
    } catch (err) { next(err); } // Repassa o erro para o error handler global (index.js)
}

// Cria um novo projeto — POST /api/v1/projects
// Passa req.body para o serviço e retorna o projeto criado com status 201 (Created).
export async function create(req, res, next) {
    try {
        const project = createProject(req.body);
        res.status(201).json(project); // 201 = recurso criado com sucesso
    } catch (err) { next(err); }
}

// Busca um projeto pelo ID — GET /api/v1/projects/:id
// O parâmetro :id vem da URL e é acessado via req.params.id.
export async function getById(req, res, next) {
    try {
        const project = getProjectById(req.params.id);
        res.json(project);
    } catch (err) { next(err); } // Se não encontrado, o serviço lança erro 404
}

// Atualiza parcialmente um projeto — PATCH /api/v1/projects/:id
// PATCH atualiza apenas os campos enviados no body (diferente de PUT que substitui tudo).
export async function update(req, res, next) {
    try {
        const project = updateProject(req.params.id, req.body);
        res.json(project);
    } catch (err) { next(err); }
}

// Remove um projeto — DELETE /api/v1/projects/:id
// Retorna status 204 (No Content) — sucesso sem corpo na resposta.
export async function remove(req, res, next) {
    try {
        deleteProject(req.params.id);
        res.sendStatus(204); // 204 = operação realizada, sem conteúdo para retornar
    } catch (err) { next(err); }
}