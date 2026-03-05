# RPG Master Backend

## 🚀 Iniciando o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) versão 18.x
- [Docker](https://docs.docker.com/get-docker/) versão 20.10.x
- [Docker Compose](https://docs.docker.com/compose/install/) versão 2.17.x

### Executando o projeto

1. Clone o repositório
2. Entre na pasta do projeto
3. Crie um arquivo `.env` com as seguintes variáveis de ambiente:

```bash
POSTGRES_USER=rpg_user
POSTGRES_PASSWORD=senha123
POSTGRES_DB=rpg_master
```

4. Execute o comando `docker-compose up -d` para iniciar o banco de dados e o servidor
5. Execute o comando `npm run start:dev` para iniciar o servidor
6. Abra o navegador e acesse `http://localhost:3000/docs`

## Estrutura do projeto

O projeto é dividido em duas partes principais:
- O servidor: O servidor é responsável por lidar com as requisições HTTP e BOT do Discord para se comunicar com o banco de dados.

### Estrutura de pastas

A estrutura de pastas do projeto é a seguinte:

```
rpg-master-backend/
│
├── prisma/
│   ├── schema.prisma
│   └── prisma.config.ts
│
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── api/
│   │   ├── api.module.ts
│   │   └── (controllers e DTOs da API REST)
│   │
│   ├── bot/
│   │   ├── bot.module.ts
│   │   ├── discord.client.ts
│   │   ├── commands/
│   │   │   ├── create-campaign.command.ts
│   │   │   ├── start-cp.command.ts
│   │   │   └── help.command.ts
│   │   └── events/
│   │       ├── ready.event.ts
│   │       ├── messageCreate.event.ts
│   │       └── interactionCreate.event.ts
│   │
│   ├── domain/
│   │   ├── campaign/
│   │   │   ├── campaign.module.ts
│   │   │   ├── campaign.service.ts
│   │   │   └── campaign.repository.ts
│   │   ├── user/
│   │   ├── server/
│   │   ├── character/
│   │   └── checkpoint/
│   │
│   ├── common/
│       ├── decorators/
│       ├── filters/
│       │   ├── is-admin.decorator.ts
│       └── utils/
│   
│
├── .env
├── docker-compose.yml
├── package.json
├── README.md
├── prisma.config.ts
└── tsconfig.json
```

## 📝 Licença

Este projeto está sob a licença MIT.