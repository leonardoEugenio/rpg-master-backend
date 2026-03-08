import { Client, Events, Interaction } from 'discord.js';
import { CommandsHandler } from './commands.handler';
import { ModalsHandler } from './modals.handler';

export function registerInteractionListener(client: Client) {
  const commandsHandler = new CommandsHandler();
  const modalsHandler = new ModalsHandler();

  client.on(Events.InteractionCreate, (interaction: Interaction) => {
    // Marca explicitamente a Promise como ignorada
    void (async () => {
      try {
        if (interaction.isChatInputCommand()) {
          await commandsHandler.handle(interaction);
        } else if (interaction.isModalSubmit()) {
          await modalsHandler.handle(interaction);
        }
      } catch (err) {
        console.error('Erro ao processar interação:', err);
        if (interaction.isRepliable())
          await interaction.reply({
            content: '❌ Ocorreu um erro.',
            ephemeral: true,
          });
      }
    })();
  });
}
