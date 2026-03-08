import { Interaction } from 'discord.js';
import { createCampaignModal } from '../modals/create-campaign.modal';

export class CommandsHandler {
  async handle(interaction: Interaction) {
    if (!interaction.isChatInputCommand()) return;

    switch (interaction.commandName) {
      case 'ping':
        await interaction.reply('Pong!');
        break;

      case 'create-campaign':
        await interaction.showModal(createCampaignModal());
        break;

      default:
        await interaction.reply({
          content: 'Comando não reconhecido.',
          ephemeral: true,
        });
    }
  }
}
