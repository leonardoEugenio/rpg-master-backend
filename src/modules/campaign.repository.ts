import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class CampaignRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(params: {
    title: string;
    theme: string;
    ownerId: number;
    channelId: string;
  }) {
    const { title, theme, ownerId, channelId } = params;

    return this.prisma.campaign.create({
      data: {
        title,
        theme,
        owner_id: ownerId,
        channel_id: channelId,
        status: true,
        server_discord_id: 4,
      },
    });
  }

  async findAll() {
    return this.prisma.campaign.findMany();
  }

  async findById(id: number) {
    return this.prisma.campaign.findUnique({ where: { id } });
  }

  async update(id: number, data: { title?: string; theme?: string }) {
    return this.prisma.campaign.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.campaign.delete({ where: { id } });
  }
}
