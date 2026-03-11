import { Injectable } from '@nestjs/common';
import {
  Guild,
  ChannelType,
  PermissionFlagsBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from 'discord.js';
import { CampaignRepository } from '../../modules/campaign.repository';
import { UserRepository } from '../../modules/user.repository';

@Injectable()
export class ServerService {
  constructor(
    private readonly campaignRepository: CampaignRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async createServer(
    userDiscordId: string,
    chennelCreateCampaign: string,
    chennelAdm: string,
    prefix: string,
    guild: Guild,
  ): Promise<{ chennelCreateCampaign: string; chennelAdm: string }> {
    const category = await guild.channels.create({
      name: 'RPG MASTER',
      type: ChannelType.GuildCategory,
    });

    const owner = await guild.members.fetch(userDiscordId);
    if (!owner) throw new Error('Erro ao obter usuário');

    const roleRpgAdm = await guild.roles.create({
      name: 'RPG ADMIN',
      color: '#FF0000',
      hoist: true,
      mentionable: true,
    });

    if (!roleRpgAdm) throw new Error('Erro ao criar role');

    await owner.roles.add(roleRpgAdm).catch((err) => {
      console.error('Erro ao adicionar role:', err);
      throw new Error('Erro ao adicionar role');
    });

    if (!category) throw new Error('Erro ao criar categoria');

    const channelCreateCampaign = await guild.channels.create({
      name: chennelCreateCampaign,
      type: ChannelType.GuildText,
      parent: category,
      reason: 'Criação de campanha',
      permissionOverwrites: [
        {
          id: guild.roles.everyone.id,
          allow: [PermissionFlagsBits.ViewChannel],
          deny: [
            PermissionFlagsBits.SendMessagesInThreads,
            PermissionFlagsBits.SendMessages,
          ],
        },
        {
          id: roleRpgAdm.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ManageChannels,
            PermissionFlagsBits.CreatePublicThreads,
          ],
        },
      ],
    });

    if (!channelCreateCampaign) throw new Error('Erro ao criar canal de texto');

    await channelCreateCampaign.send(`
        🎲 **Bem-vindo ao canal de criação de campanha!**

        Este canal é onde você pode criar sua campanha.
        Ainda estamos trabalhando para melhorar o sua experiência. 😊
        Esperamos que você se divirta!

        `);

    const button = new ButtonBuilder()
      .setCustomId('create-campaign')
      .setLabel('Criar Campanha')
      .setStyle(ButtonStyle.Primary);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(button);

    await channelCreateCampaign.send({
      components: [row],
    });

    const channelAdm = await guild.channels.create({
      name: chennelAdm,
      type: ChannelType.GuildText,
      parent: category,
      reason: 'Administração',
      permissionOverwrites: [
        {
          id: guild.roles.everyone.id,
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: roleRpgAdm.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ManageChannels,
          ],
        },
      ],
    });

    if (!channelAdm) throw new Error('Erro ao criar canal de texto');

    return {
      chennelCreateCampaign: channelCreateCampaign.id,
      chennelAdm: channelAdm.id,
    };
  }
}
