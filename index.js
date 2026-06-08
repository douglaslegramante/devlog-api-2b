// ============================================================
// PASSO A PASSO — COMO ESTE PROJETO FOI CRIADO
// ============================================================
// npm init -y                  → inicia um novo projeto Node.js (gera o package.json)
// npm install express          → instala o framework Express (servidor HTTP)
// Configura type:module        → adicionar "type": "module" no package.json habilita ES Modules (import/export)
// npm install nodemon --save-dev → instala o nodemon apenas como dependência de desenvolvimento
// Configura os scripts no package.json:
//   "start": "node index.js"   → inicia o servidor em produção
//   "dev":   "nodemon index.js"→ inicia o servidor em modo de desenvolvimento (reinicia automaticamente ao salvar)
// Criar o arquivo index.js     → ponto de entrada da aplicação
// Configurar o servidor Express→ registrar middlewares e rotas
// Executar com: npm run dev

// ── Importações ──────────────────────────────────────────────
import 'dotenv/config';           // Carrega as variáveis de ambiente do arquivo .env (ex: JWT_SECRET, PORT)
import express from 'express';    // Framework web para criação do servidor HTTP
import morgan from 'morgan';      // Middleware de log de requisições HTTP no terminal
import projectRoutes from './routes/projectRoutes.js'; // Rotas relacionadas a projetos
import authRoutes from './routes/authRoutes.js';       // Rotas relacionadas à autenticação

// Cria a instância principal da aplicação Express
const app = express();

// ── Middlewares globais ─────────────────────────────────────
// Middlewares são funções executadas ANTES dos handlers de rota.
// Eles rodam em ordem de registro para toda requisição recebida.
app.use(express.json()); // Interpreta o corpo das requisições como JSON (req.body)
app.use(morgan('dev'));  // Exibe logs de cada requisição no terminal (método, rota, status, tempo)


// ── Rotas ────────────────────────────────────────────────────
// Todas as rotas de projetos ficam acessíveis sob o prefixo /api/v1/projects
app.use('/api/v1/projects', projectRoutes);
// Todas as rotas de autenticação ficam acessíveis sob o prefixo /api/v1/auth
app.use('/api/v1/auth', authRoutes);

// Rota de saúde (health check) — usada para verificar se o servidor está no ar
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',              // Indica que o servidor está funcionando
    env: process.env.NODE_ENV, // Exibe o ambiente atual (development, production, etc.)
    version: '1.0.0'           // Versão da API
  });
});

// ── Middleware de 404 ────────────────────────────────────────
// Captura qualquer requisição que não corresponda a nenhuma rota registrada acima.
// Deve ser registrado APÓS todas as rotas.
app.use((req, res, next) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,   // Caminho que foi acessado
    method: req.method // Método HTTP utilizado (GET, POST, etc.)
  });
});

// ── Error handler (4 params — SEMPRE ÚLTIMO) ─────────────────
// Middleware especial para tratamento centralizado de erros.
// É identificado pelo Express por ter EXATAMENTE 4 parâmetros: (err, req, res, next).
// Qualquer controller que chame next(err) direciona o fluxo para cá.
app.use((err, req, res, next) => {
  console.error(err.message); // Registra a mensagem de erro no terminal
  res.status(err.statusCode || 500).json({
    // Usa o statusCode customizado do erro (ex: 404) ou 500 como fallback
    error: err.message || 'Erro interno do servidor'
  });
});

// ── Iniciar o servidor ───────────────────────────────────────
const PORT = process.env.PORT || 3000; // Usa a porta definida no .env; fallback para 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
});