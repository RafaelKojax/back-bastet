# 🎓 Bastet - Plataforma de Cursos

Projeto Full-Stack desenvolvido para a disciplina de Backend Node.js com SQL do Instituto INFnet. O sistema possui arquitetura MVC, autenticação via JWT, criptografia de senhas com bcrypt e banco de dados relacional.

## 🛠️ Tecnologias Utilizadas
* **Back-end:** Node.js, Express
* **Banco de Dados:** MariaDB / MySQL
* **ORM:** Sequelize
* **Segurança:** JSON Web Token (JWT), bcryptjs, CORS, Cookie Parser
* **Front-end:** Next.js, React, Tailwind CSS

---

## 🚀 Como executar o projeto (Guia do Avaliador)

### 1. Preparando o Banco de Dados
1. Abra o seu SGBD (DBeaver, MySQL Workbench, etc).
2. Crie um banco de dados vazio executando: `CREATE DATABASE sistema_cursos;`

### 2. Configurando e Rodando o Back-end
1. Clone este repositório.
2. Abra o terminal na pasta do Back-end e instale as dependências:
   ```bash
   npm install

### 3. Criando o arquivo .env
1. Crie um arquivo chamado .env na raiz do projeto (use o .env.example como base) e insira a senha do seu banco de dados local.
2. incie o servidor:
    ```bash
    npm run dev

### 4. Populando o Banco de Dados
1. IMPORTANTE: Após rodar o servidor Back-end pela primeira vez, as tabelas estarão vazias. Para testar a interface do Front-end, execute o script SQL abaixo no seu DBeaver/Workbench para inserir os 8 cursos iniciais:
    ```SQL
    USE sistema_cursos;

INSERT INTO Cursos (nome, descricao, capa, inscricoes, inicio, createdAt, updatedAt) VALUES
('Desenvolvimento Web com React e Next.js', 'Aprenda a criar websites modernos.', '[https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80](https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80)', 1234, '2026-08-20', NOW(), NOW()),
('Introdução à Inteligência Artificial', 'Descubra os fundamentos da IA.', '[https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500&q=80](https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500&q=80)', 5678, '2026-08-15', NOW(), NOW()),
('Fotografia para Iniciantes', 'Aprenda os princípios da fotografia.', '[https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80](https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80)', 9012, '2026-09-10', NOW(), NOW()),
('Inglês Instrumental para o Mercado', 'Aprimore sua comunicação em inglês.', '[https://images.unsplash.com/photo-1546410531-bd4cb01bd025?w=500&q=80](https://images.unsplash.com/photo-1546410531-bd4cb01bd025?w=500&q=80)', 13579, '2026-09-05', NOW(), NOW()),
('Finanças Pessoais para Iniciantes', 'Aprenda a gerenciar seu dinheiro.', '[https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80](https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80)', 17263, '2026-10-01', NOW(), NOW()),
('Culinária Vegetariana', 'Descubra o mundo da culinária sem carne.', '[https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500&q=80](https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500&q=80)', 21947, '2026-10-20', NOW(), NOW()),
('Yoga para Iniciantes', 'Melhore sua flexibilidade e bem-estar.', '[https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80)', 26531, '2026-11-15', NOW(), NOW()),
('Produtividade Pessoal', 'Aprenda técnicas de gestão de tempo.', '[https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&q=80](https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&q=80)', 31315, '2026-12-05', NOW(), NOW());


### 5. Rodando o Front-end
1. Na pasta do Front-end (Next.js), instale as dependências: npm install
2. Inicie o servidor do Front-end: npm run dev
3. Acesse http://localhost:3000 (ou 3001) e faça o cadastro de um novo usuário para testar o fluxo de inscrições!