import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(params: {
    username: string;
    ds_user_id: string;
  }): Promise<User> {
    const { username, ds_user_id } = params;

    return this.prisma.user.create({
      data: {
        discord_username: username,
        discord_id: ds_user_id,
      },
    });
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async findById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findByIdDiscord(id: string): Promise<User | null> {
    return this.prisma.user.findFirst({ where: { discord_id: id } });
  }

  async update(
    id: number,
    data: { name?: string; description?: string },
  ): Promise<User> {
    return this.prisma.user.update({ where: { id }, data });
  }

  async delete(id: number): Promise<User> {
    return this.prisma.user.delete({ where: { id } });
  }
}
