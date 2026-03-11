import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import * as dotenv from 'dotenv';
dotenv.config();

const commands = [
  new SlashCommandBuilder()
    .setName('create-campaign')
    .setDescription('Criar uma nova campanha'),
  new SlashCommandBuilder()
    .setName('init-rpg-master')
    .setDescription(
      'Iniciar o bot RPG Master, criar o servidor e configurar as regras',
    ),
].map((cmd) => cmd.toJSON());

const rest = new REST({ version: '10' }).setToken(
  String(process.env.DISCORD_TOKEN),
);

void (async () => {
  try {
    console.log('Registrando comandos na guilda...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.DISCORD_CLIENT_ID!, // seu Application ID
        process.env.DISCORD_GUILD_ID!, // ID do servidor de teste
      ),
      { body: commands },
    );

    console.log(commands.map((cmd) => cmd.name));

    console.log('Comandos registrados!');
  } catch (err) {
    console.error(err);
  }
})();
