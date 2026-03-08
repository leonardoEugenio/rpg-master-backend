// src/bot/services/campaign.service.ts
import { Injectable } from '@nestjs/common';
import { Guild, TextChannel, ChannelType } from 'discord.js';
import { CampaignRepository } from '../../modules/campaign.repository';
import { UserRepository } from '../../modules/user.repository';

@Injectable()
export class CampaignService {
  constructor(
    private readonly campaignRepository: CampaignRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async createCampaign(
    userDiscordId: string,
    username: string,
    guild: Guild,
    title: string,
    theme: string,
  ): Promise<{ campaignId: number; channel: TextChannel }> {
    let user = await this.userRepository.findByIdDiscord(userDiscordId);
    if (!user) {
      user = await this.userRepository.create({
        username,
        ds_user_id: userDiscordId,
      });

      if (!user) throw new Error('Erro ao inserir usuário');
    }

    if (!guild) throw new Error('Erro ao obter guild');

    const channel = await guild.channels.create({
      name: title,
      type: ChannelType.GuildText,
      reason: theme,
    });

    if (!channel) throw new Error('Erro ao criar canal de texto');

    const campaign = await this.campaignRepository.create({
      title,
      theme,
      ownerId: user.id,
      channelId: channel.id,
    });

    if (!campaign) throw new Error('Erro ao inserir campanha');

    return { campaignId: campaign.id, channel };
  }
}
