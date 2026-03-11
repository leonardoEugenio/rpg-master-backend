import { ModalSubmitInteraction } from 'discord.js';
import { PrismaService } from 'src/database/prisma.service';
import { UserRepository } from '../../modules/user.repository';
import { CampaignRepository } from '../../modules/campaign.repository';
import { CampaignService } from '../services/campaign.service';
import { ServerService } from '../services/server.service';

// Instâncias compartilhadas
const prisma = new PrismaService();
const userRepository = new UserRepository(prisma);
const campaignRepository = new CampaignRepository(prisma);
const campaignService = new CampaignService(campaignRepository, userRepository);
const serverService = new ServerService(campaignRepository, userRepository);

export class ModalsHandler {
  async handle(interaction: ModalSubmitInteraction) {
    if (interaction.customId) {
      if (interaction.customId === 'create-campaign') {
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
    if (interaction.customId === 'init_server') {
      const prefix = interaction.fields.getTextInputValue('prefix');
      const channelCreateCampaign = interaction.fields.getTextInputValue(
        'channel_create_campaign',
      );
      const channelAdm = interaction.fields.getTextInputValue('channel_adm');

      console.log(prefix, channelCreateCampaign, channelAdm);

      try {
        const { chennelCreateCampaign, chennelAdm } =
          await serverService.createServer(
            interaction.user.id,
            channelCreateCampaign,
            channelAdm,
            prefix,
            interaction.guild!,
          );

        await interaction.reply({
          content: `
              📖 Configuração do servidor criada!
              \nPrefixo: **${prefix}**
              \nCanal de criação de campanha: <#${chennelCreateCampaign}>
              \nCanal de administração: <#${chennelAdm}>
            `,
          ephemeral: true,
        });
      } catch (err) {
        console.error('Erro ao criar servidor:', err);
        await interaction.reply({
          content: '❌ Ocorreu um erro ao criar o servidor.',
          ephemeral: true,
        });
      }
    }
  }
}
