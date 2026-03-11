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
        console.log(interaction.isButton());
        if (interaction.isChatInputCommand() || interaction.isButton()) {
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
