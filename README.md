# 🐳 DesafioDocker

Este projeto prático focado em conteinerização de APIs Node.js e bancos de dados relacionais foi desenvolvido como parte da Formação Acelerada em Programação DevOps. O objetivo é orquestrar múltiplos microsserviços independentes utilizando Docker e Docker Compose.

## 🏗️ Arquitetura do Projeto

O ecossistema é composto por 3 APIs independentes, cada uma com seu próprio banco de dados PostgreSQL isolado:
*   **Borracharia API** (Node.js/Express) + PostgreSQL
*   **Mercadinho API** (Node.js/Express) + PostgreSQL
*   **Sorveteria API** (Node.js/Express) + PostgreSQL

## 🚀 Tecnologias Utilizadas

*   **Node.js** (v18 Alpine)
*   **PostgreSQL** (v15 Alpine)
*   **Docker & Docker Compose**

## ⚙️ Como executar localmente

### Pré-requisitos
Certifique-se de ter o [Docker](https://www.docker.com/) e o Docker Compose instalados na sua máquina.

### Passo a passo

1. Clone este repositório:
   ```bash
   git clone [https://github.com/hrvtonn/DesafioDocker.git](https://github.com/hrvtonn/DesafioDocker.git)

2.  Acesse a pasta do projeto:

   cd DesafioDocker

Suba a infraestrutura completa com o Docker Compose:

   docker compose up --build

