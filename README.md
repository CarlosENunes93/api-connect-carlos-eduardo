# API Connect

## Descrição

A API Connect é uma API REST desenvolvida como Produto Mínimo Viável (MVP) para gerenciamento de usuários. A aplicação permite cadastrar, listar, consultar, atualizar e remover usuários por meio de requisições HTTP, aplicando conceitos de arquitetura REST, organização modular e separação de responsabilidades.

Os dados são armazenados temporariamente em memória, utilizando uma estrutura baseada em array. Dessa forma, o projeto simula uma camada de persistência sem a necessidade de um banco de dados externo.

## Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- JSON
- npm
- Nodemon
- Git
- GitHub

## Estrutura do projeto

```text
api-connect/
├── src/
│   ├── controllers/
│   │   └── usercontroller.js
│   ├── data/
│   │   └── users.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── server.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Instalação e execução local

### Pré-requisitos

É necessário possuir o Node.js e o npm instalados no computador.

### 1. Clonar o repositório

```bash
git clone https://github.com/CarlosENunes93/api-connect-carlos-eduardo.git
```

### 2. Acessar a pasta do projeto

```bash
cd api-connect-carlos-eduardo
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar a aplicação

```bash
npm run dev
```

O servidor ficará disponível em:

```text
http://localhost:3000
```

## Endpoints da API

| Método | Endpoint | Descrição | Sucesso | Possíveis erros |
|---|---|---|---|---|
| GET | `/usuarios` | Lista todos os usuários | 200 OK | - |
| GET | `/usuarios/:id` | Busca um usuário pelo ID | 200 OK | 404 Not Found |
| POST | `/usuarios` | Cadastra um novo usuário | 201 Created | 400 Bad Request |
| PUT | `/usuarios/:id` | Atualiza um usuário existente | 200 OK | 400 Bad Request / 404 Not Found |
| DELETE | `/usuarios/:id` | Remove um usuário | 204 No Content | 404 Not Found |

## Exemplo de cadastro

### POST `/usuarios`

**Content-Type:** `application/json`

```json
{
  "nome": "Ana Evidencia",
  "email": "ana.evidencia@example.com"
}
```

Exemplo de resposta de sucesso:

```json
{
  "data": {
    "id": 1,
    "nome": "Ana Evidencia",
    "email": "ana.evidencia@example.com"
  }
}
```

**Status HTTP:** `201 Created`

## Validações

As operações de cadastro e atualização verificam a presença dos campos obrigatórios `nome` e `email`.

Requisições inválidas recebem resposta JSON padronizada utilizando a chave `error` e o status HTTP `400 Bad Request`.

As respostas bem-sucedidas com conteúdo utilizam a chave `data`, mantendo um formato JSON consistente e previsível para o cliente da API.

## Tratamento de erros

A API realiza o tratamento explícito de situações em que um usuário não é encontrado. Nas operações que utilizam o identificador `/usuarios/:id`, a ausência do registro solicitado resulta em uma resposta JSON de erro acompanhada do status HTTP `404 Not Found`.

## Arquitetura

O projeto utiliza uma organização modular baseada no princípio de Separação de Responsabilidades (Separation of Concerns - SoC):

- **Routes:** definem os endpoints e os métodos HTTP disponíveis.
- **Controllers:** concentram a lógica responsável pelo processamento das requisições e construção das respostas.
- **Data:** simula a camada de persistência utilizando uma estrutura de dados em memória.
- **Server:** configura o Express, o middleware para interpretação de JSON, registra as rotas e inicializa o servidor HTTP.

Essa divisão reduz o acoplamento entre os componentes e facilita a manutenção, evolução e compreensão do código.

## Persistência

Por se tratar de um MVP, os dados são armazenados em memória durante a execução do servidor. A aplicação utiliza uma estrutura baseada em array e uma estratégia de geração de identificadores para distinguir os registros.

Como não há banco de dados permanente nesta versão, os dados adicionados durante a execução podem ser perdidos quando o servidor é reiniciado.

## Autor

Carlos Eduardo