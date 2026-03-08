import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ServerDiscord } from '@prisma/client';

@Injectable()
export class ServerDiscordRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(params: {
    serverId: string;
    idChannelManager: string;
    idChannelCreateCp: string;
    prefix: string;
  }): Promise<ServerDiscord> {
    const { serverId, idChannelManager, idChannelCreateCp, prefix } = params;

    return this.prisma.serverDiscord.create({
      data: {
        server_id: serverId,
        id_channel_mannager: idChannelManager,
        id_channel_create_cp: idChannelCreateCp,
        prefix,
      },
    });
  }

  async findAll(): Promise<ServerDiscord[]> {
    return this.prisma.serverDiscord.findMany();
  }

  async findById(id: number): Promise<ServerDiscord | null> {
    return this.prisma.serverDiscord.findUnique({ where: { id } });
  }

  async update(
    id: number,
    data: { prefix?: string; idChannelCreateCp?: string },
  ): Promise<ServerDiscord> {
    return this.prisma.serverDiscord.update({ where: { id }, data });
  }

  async delete(id: number): Promise<ServerDiscord> {
    return this.prisma.serverDiscord.delete({ where: { id } });
  }
}
