// ============================================================
// MIDDLEWARE DE VALIDAÇÃO DE PROJETO
// Valida os dados enviados no corpo (req.body) antes de
// criar ou atualizar um projeto.
// Se houver erros, retorna 400 com a lista de mensagens.
// Se tudo estiver correto, chama next() para prosseguir.
// ============================================================

export function validateProject(req, res, next) { 
  // Extrai apenas os campos relevantes do corpo da requisição
  const { title, description } = req.body; 
  
  // Array que acumula todas as mensagens de erro encontradas
  const errors = []; 
  
  // Regra 1: title é obrigatório
  if (!title) { 
    errors.push('O campo title é obrigatório'); 
  } 

  // Regra 2: se title foi enviado, deve ter ao menos 3 caracteres
  // .trim() remove espaços em branco nas extremidades antes de contar
  if (title && title.trim().length < 3) { 
    errors.push('title deve ter ao menos 3 caracteres'); 
  } 

  // Regra 3: description é opcional, mas se enviado não pode ultrapassar 500 caracteres
  if (description && description.length > 500) { 
    errors.push('description deve ter no máximo 500 caracteres'); 
  } 
  
  // Se houver qualquer erro, interrompe a requisição e retorna a lista de problemas
  if (errors.length > 0) { 
    return res.status(400).json({ errors }); // 400 = Bad Request (dados inválidos)
  } 
  
  next(); // Todos os dados são válidos — passa para o controller
} 