# API REST — Gerenciador de Projetos

Projeto didático de uma API REST construída com **Node.js** e **Express**, com autenticação via **JWT**. Desenvolvido para estudo e revisão dos conceitos fundamentais de back-end.

---

## Tecnologias utilizadas

| Pacote | Função |
|---|---|
| `express` | Framework HTTP para criação do servidor e das rotas |
| `jsonwebtoken` | Geração e verificação de tokens JWT |
| `bcryptjs` | Hash de senhas (disponível no projeto para prática) |
| `dotenv` | Carrega variáveis de ambiente do arquivo `.env` |
| `morgan` | Log de requisições HTTP no terminal |
| `nodemon` | Reinicia o servidor automaticamente ao salvar (dev) |

---

## Estrutura do projeto

```
├── index.js                  → Ponto de entrada: configura e inicia o servidor
├── package.json              → Dependências e scripts do projeto
├── .env                      → Variáveis de ambiente (não versionar!)
│
├── routes/
│   ├── authRoutes.js         → Endpoints de autenticação (login)
│   └── projectRoutes.js      → Endpoints CRUD de projetos
│
├── controllers/
│   ├── authController.js     → Lógica de login e geração de token
│   └── projectController.js  → Lógica de cada operação CRUD
│
├── middlewares/
│   ├── authenticate.js       → Verifica se o token JWT é válido
│   └── validateProject.js    → Valida os campos do body da requisição
│
└── services/
    └── projectServices.js    → Manipulação dos dados (simula o banco)
```

### Fluxo de uma requisição

```
Cliente (Thunder Client / Postman)
        ↓
    index.js          ← registra middlewares globais e rotas
        ↓
    routes/           ← define qual controller e middlewares serão chamados
        ↓
  middlewares/        ← authenticate, validateProject (executados antes do controller)
        ↓
  controllers/        ← recebe req, chama o serviço e devolve a resposta
        ↓
   services/          ← contém as regras de negócio e acesso aos dados
```

---

## Como executar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Criar o arquivo de variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=sua_chave_secreta_aqui
```

> **Atenção:** nunca suba o arquivo `.env` para repositórios públicos. Adicione-o ao `.gitignore`.

### 3. Iniciar o servidor

```bash
# Modo desenvolvimento (reinicia ao salvar)
npm run dev

# Modo produção
npm start
```

O servidor estará disponível em `http://localhost:3000`.

---

## Endpoints disponíveis

### Autenticação

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Não | Faz login e retorna um token JWT |

**Body esperado:**
```json
{
  "email": "ana@devlog.com",
  "senha": "123456"
}
```

**Usuários disponíveis para teste:**

| Email | Senha |
|---|---|
| ana@devlog.com | 123456 |
| bob@devlog.com | abcdef |

---

### Projetos

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/api/v1/projects` | Não | Lista todos os projetos |
| GET | `/api/v1/projects/:id` | Não | Retorna um projeto pelo ID |
| POST | `/api/v1/projects` | **Sim** | Cria um novo projeto |
| PATCH | `/api/v1/projects/:id` | **Sim** | Atualiza parcialmente um projeto |
| DELETE | `/api/v1/projects/:id` | **Sim** | Remove um projeto |

**Body para POST e PATCH:**
```json
{
  "title": "Meu Projeto",
  "description": "Descrição opcional"
}
```

**Regras de validação:**
- `title` é obrigatório e deve ter no mínimo 3 caracteres.
- `description` é opcional e deve ter no máximo 500 caracteres.

---

### Como usar rotas autenticadas

1. Faça login no endpoint `POST /api/v1/auth/login` e copie o token retornado.
2. Nas rotas protegidas, envie o token no header da requisição:

```
Authorization: Bearer <token_aqui>
```

---

### Rota de health check

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Verifica se o servidor está no ar |

---

## Conceitos abordados neste projeto

- **REST API** — arquitetura para comunicação entre cliente e servidor via HTTP
- **Express Router** — agrupamento de rotas por recurso (`/projects`, `/auth`)
- **Middlewares** — funções intermediárias que processam a requisição antes do controller
- **JWT (JSON Web Token)** — autenticação stateless via token assinado
- **Variáveis de ambiente** — configurações sensíveis separadas do código
- **Camadas de responsabilidade** — routes → middlewares → controllers → services
- **Tratamento de erros** — error handler centralizado com `next(err)`
- **Códigos HTTP** — 200, 201, 204, 400, 401, 404, 500

---

## Sugestões de prática

- [ ] Criar um arquivo `.env` e testar o projeto localmente
- [ ] Testar todos os endpoints com Thunder Client ou Postman
- [ ] Tentar acessar uma rota protegida sem token e observar a resposta
- [ ] Adicionar o campo `status` ao modelo de projeto
- [ ] Implementar o hash de senha usando o `bcryptjs` (já instalado)
- [ ] Criar uma rota `GET /api/v1/auth/me` que retorna os dados do usuário logado
- [ ] Substituir o array em memória por um banco de dados real.
