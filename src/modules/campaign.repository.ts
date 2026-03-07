import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class CampaignRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(params: { title: string; theme: string; ownerId: number }) {
    const { title, theme, ownerId } = params;

    return this.prisma.campaign.create({
      data: {
        title: title,
        tema: theme,
        owner_id: ownerId,
        channel_id: '1479943280119648339',
        status: true,
        server_discord_id: 1,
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
