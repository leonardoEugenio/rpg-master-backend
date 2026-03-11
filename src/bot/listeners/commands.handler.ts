import { Interaction } from 'discord.js';
import { createCampaignModal } from '../modals/create-campaign.modal';
import { initDSServerModal } from '../modals/create-ds-server.modal';

export class CommandsHandler {
  async handle(interaction: Interaction) {
    if (!interaction.isChatInputCommand()) return;
    if (!interaction.guild) {
      await interaction.reply({
        content: 'Esse comando só pode ser usado em servidores.',
        ephemeral: true,
      });
      return;
    }

    switch (interaction.commandName) {
      case 'init-rpg-master': {
        await interaction.showModal(initDSServerModal());
        break;
      }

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
