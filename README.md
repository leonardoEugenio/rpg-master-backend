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
5. Criar banco pelo prisma `npx prisma migrate dev --name init --create-only`
6. Execute o comando `npm run start:dev` para iniciar o servidor
7. Abra o navegador e acesse `http://localhost:3000/docs`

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
│   └── seed.ts
│
├── src/
│
│   ├── main.ts
│   ├── app.module.ts
│
│   ├── api/
│   │   ├── api.module.ts
│   │   ├── controllers/
│   │   │   ├── campaign.controller.ts
│   │   │   ├── character.controller.ts
│   │   │   └── user.controller.ts
│   │   └── dto/
│   │
│   ├── bot/
│   │   ├── bot.module.ts
│   │   ├── discord.client.ts
│   │   │
│   │   ├── commands/
│   │   │   ├── create-campaign.command.ts
│   │   │   ├── start-campaign.command.ts
│   │   │   └── help.command.ts
│   │   │
│   │   └── events/
│   │       ├── ready.event.ts
│   │       ├── interactionCreate.event.ts
│   │       └── messageCreate.event.ts
│
│   ├── modules/
│   │   ├── campaign/
│   │   │   ├── campaign.module.ts
│   │   │   ├── campaign.service.ts
│   │   │   └── campaign.repository.ts
│   │   │
│   │   ├── character/
│   │   │   ├── character.module.ts
│   │   │   ├── character.service.ts
│   │   │   └── character.repository.ts
│   │   │
│   │   ├── user/
│   │   │   ├── user.module.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.repository.ts
│   │   │
│   │   └── server/
│   │
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   └── utils/
│
├── docker-compose.yml
├── .env
├── package.json
└── tsconfig.json
```

## 📝 Licença

Este projeto está sob a licença MIT.
