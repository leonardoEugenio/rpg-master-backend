import { Module } from '@nestjs/common';
import { DiscordClientService } from './discord.client';

@Module({
  providers: [DiscordClientService],
  exports: [DiscordClientService],
})
export class DiscordModule {}
