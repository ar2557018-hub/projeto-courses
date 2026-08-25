# Projeto Courses - CRUD com Node.js e Prisma ORM

Atividade prática para criação de um CRUD simples de cursos utilizando Node.js, TypeScript, Prisma ORM e banco de dados SQLite.

## Tecnologias Utilizadas

- Node.js
- TypeScript
- Prisma ORM
- SQLite
- tsx

## Como Executar o Projeto

1. Instalar as dependências:
   ```bash
   npm install
    
    Gerar a estrutura do banco de dados:

Bash
npx prisma migrate dev --name init
Executar os scripts do CRUD:

Criar curso: npm run create

Listar cursos: npm run findAll

Buscar curso por ID: npm run findById

Atualizar curso: npm run update

Deletar curso: npm run delete

Estrutura do Projeto
prisma/schema.prisma: Configuração da tabela de cursos.

src/prisma.ts: Conexão com a instância do Prisma Client.

src/Courses/: Contém os scripts das operações de CRUD (create.ts, findAll.ts, findById.ts, update.ts, delete.ts).