# 🇧🇷 Feriados Brasil

Aplicação web desenvolvida em React para consulta de feriados nacionais brasileiros por ano. Utiliza a BrasilAPI para buscar informações atualizadas e apresentar os resultados de forma organizada e intuitiva.

## 🚀 Funcionalidades

- Página inicial com apresentação do sistema.
- Consulta de feriados por ano.
- Validação do ano informado.
- Integração com a BrasilAPI.
- Exibição da quantidade de feriados encontrados.
- Listagem dos feriados em tabela.
- Apresentação da data, nome, tipo e dia da semana.
- Tratamento de erros durante as consultas.
- Opção para realizar novas consultas.

## 🛠️ Tecnologias utilizadas

- **React:** desenvolvimento da interface.
- **JavaScript:** lógica da aplicação.
- **React Router DOM:** gerenciamento das rotas e navegação entre páginas.
- **Vite:** ferramenta de desenvolvimento e build.
- **CSS:** estilização da aplicação.
- **BrasilAPI:** fornecimento dos dados dos feriados nacionais.

## 🔗 API utilizada

Os dados são obtidos por meio da BrasilAPI:

https://brasilapi.com.br/docs#tag/Feriados-Nacionais

Endpoint utilizado:

```text
https://brasilapi.com.br/api/feriados/v1/{ano}
```

## 💻 Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- NPM instalado.
- Git (opcional).

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acesse a pasta do projeto

```bash
cd feriados-brasil
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm run dev
```

Acesse o endereço disponibilizado pelo Vite no terminal, geralmente:

```text
http://localhost:5173
```

## 📂 Estrutura do projeto

```text
feriados-brasil/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Consulta.jsx
│   │   └── Resultados.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## 🧭 Navegação

A aplicação utiliza React Router DOM para organizar as páginas:

| Rota | Página |
|---|---|
| `/` | Página inicial |
| `/feriados` | Consulta de ano |
| `/feriados/:ano` | Resultados da consulta |

## 🎯 Objetivo do projeto

Projeto desenvolvido com finalidade acadêmica e prática, visando aprofundar conhecimentos em React, componentes, gerenciamento de estados, navegação entre páginas, consumo de APIs e tratamento de dados assíncronos.

---

**Feriados Brasil 🇧🇷**
