// ============================================================
// SERVIÇOS DE PROJETOS (camada de dados / regras de negócio)
// Responsável por toda a lógica de manipulação dos projetos.
// Em uma aplicação real, este arquivo faria chamadas a um banco
// de dados (ex: Prisma, Sequelize, MongoDB). Aqui usamos um
// array em memória para simplificar o aprendizado.
// ============================================================

// Array que age como "banco de dados" em memória.
// Os dados são reiniciados toda vez que o servidor é reiniciado.
let projects = [
    { id: 1001, title: "Meu primeiro projeto", description: "concluido", createdAt: "" },
    { id: 1002, title: "Um projeto Qualquer", description: "iniciado", createdAt: "" },
    { id: 1003, title: "Projeto Top", description: "iniciado", createdAt: "" }
]; // "banco" em memória

// Retorna todos os projetos sem filtro
export function listProjects() {
    return projects;
}

// Cria e adiciona um novo projeto ao array.
// Recebe title e description via desestruturação do objeto body.
export function createProject({ title, description }) {
    const project = {
        id: parseInt(Date.now().toString()), // Gera um ID único baseado no timestamp atual
        title,
        description: description || '',      // Se description não for enviado, usa string vazia
        createdAt: new Date().toISOString()  // Data/hora de criação no formato ISO 8601
    };
    projects.push(project); // Adiciona o novo projeto ao array
    return project;          // Retorna o projeto criado para o controller
}

// Busca um projeto pelo ID.
// Lança um erro personalizado com statusCode 404 se não encontrado —
// o error handler global em index.js capturará e responderá ao cliente.
export function getProjectById(id) {
    const project = projects.find(p => p.id === parseInt(id)); // Converte id (string da URL) para número
    if (!project) {
        const err = new Error('Projeto não encontrado');
        err.statusCode = 404; // Código HTTP adicionado ao objeto Error para uso no error handler
        throw err; // Lança o erro — o controller vai capturar com catch(err) e chamar next(err)
    }
    return project;
}

// Atualiza os dados de um projeto existente.
// Usa spread operator para mesclar os dados antigos com os novos,
// preservando o ID original independente do que venha no body.
export function updateProject(id, data) {
    const index = projects.findIndex(p => p.id === parseInt(id)); // Encontra o índice no array
    if (index === -1) {
        const err = new Error('Projeto não encontrado');
        err.statusCode = 404;
        throw err;
    }
    // { ...projects[index] } → copia todos os campos existentes
    // { ...data }            → sobrescreve apenas os campos enviados no body
    // { id: projects[index].id } → garante que o ID nunca seja alterado
    projects[index] = { ...projects[index], ...data, id: projects[index].id };
    return projects[index]; // Retorna o projeto já atualizado
}

// Remove um projeto do array pelo ID.
// splice(index, 1) remove 1 elemento a partir do índice encontrado.
export function deleteProject(id) {
    const index = projects.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
        const err = new Error('Projeto não encontrado');
        err.statusCode = 404;
        throw err;
    }
    projects.splice(index, 1); // Remove o projeto do array em memória
}