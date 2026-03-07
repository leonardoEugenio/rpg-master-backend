import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.modules';
import { PrismaModule } from './database/prisma.module';
import { DiscordModule } from './bot/discord.module';

@Module({
  imports: [PrismaModule, ApiModule, DiscordModule],
})
export class AppModule {}
