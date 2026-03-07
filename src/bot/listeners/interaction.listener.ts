import { Client, Events, Interaction } from 'discord.js';
import { createCampaignModal } from '../modals/create-campaign.modal';

export function registerInteractionListener(client: Client) {
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  client.on(Events.InteractionCreate, async (interaction: Interaction) => {
    if (interaction.isChatInputCommand()) {
      if (interaction.commandName === 'ping') {
        try {
          await interaction.reply('Pong!');
        } catch (err) {
          console.error('Erro ao responder ping:', err);
        }
        return;
      }

      if (interaction.commandName === 'create-campaign') {
        try {
          await interaction.showModal(createCampaignModal());
        } catch (err) {
          console.error('Erro ao abrir modal:', err);
        }
        return;
      }
    }

    if (interaction.isModalSubmit()) {
      if (interaction.customId === 'create-campaign') {
        try {
          const title = interaction.fields.getTextInputValue('title');
          const theme = interaction.fields.getTextInputValue('theme');

          await interaction.reply({
            content: `📖 Campanha criada!\nTítulo: **${title}**\nTema: **${theme}**`,
            ephemeral: true,
          });
        } catch (err) {
          console.error('Erro ao submeter modal:', err);
        }
      }
    }
  });
}
