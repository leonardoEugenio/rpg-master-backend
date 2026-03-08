import { ModalSubmitInteraction } from 'discord.js';
import { PrismaService } from 'src/database/prisma.service';
import { UserRepository } from '../../modules/user.repository';
import { CampaignRepository } from '../../modules/campaign.repository';
import { CampaignService } from '../services/campaign.service';

// Instâncias compartilhadas
const prisma = new PrismaService();
const userRepository = new UserRepository(prisma);
const campaignRepository = new CampaignRepository(prisma);
const campaignService = new CampaignService(campaignRepository, userRepository);

export class ModalsHandler {
  async handle(interaction: ModalSubmitInteraction) {
    if (interaction.customId !== 'create-campaign') return;

    const title = interaction.fields.getTextInputValue('title');
    const theme = interaction.fields.getTextInputValue('theme');

    try {
      const { channel } = await campaignService.createCampaign(
        interaction.user.id,
        interaction.user.username,
        interaction.guild!,
        title,
        theme,
      );

      await interaction.reply({
        content: `📖 Campanha criada!\nTítulo: **${title}**\nTema: **${theme}**\nAcesse o canal: <#${channel.id}>`,
        ephemeral: true,
      });
    } catch (err) {
      console.error('Erro ao criar campanha:', err);
      await interaction.reply({
        content: '❌ Ocorreu um erro ao criar a campanha.',
        ephemeral: true,
      });
    }
  }
}
