import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client, GatewayIntentBits, Events } from 'discord.js';
import { registerInteractionListener } from './listeners/interaction.listener';

@Injectable()
export class DiscordClientService extends Client implements OnModuleInit {
  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
      ],
    });
  }

  async onModuleInit() {
    this.once(Events.ClientReady, () => {
      console.log(`🤖 Bot logado como ${this.user?.tag}`);
      this.registerListeners();
    });

    await this.login(process.env.DISCORD_TOKEN);
  }

  public registerListeners() {
    registerInteractionListener(this);
  }
}
