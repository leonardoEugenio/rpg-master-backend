import {
  ModalBuilder,
  ActionRowBuilder,
  TextInputBuilder,
  TextInputStyle,
} from 'discord.js';

export function initDSServerModal() {
  const channelAdm = new TextInputBuilder()
    .setCustomId('channel_adm')
    .setLabel('Nome do canal de administração')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const chennelCreateCampaign = new TextInputBuilder()
    .setCustomId('channel_create_campaign')
    .setLabel('Nome do canal de criação de campanha')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const prefix = new TextInputBuilder()
    .setCustomId('prefix para comandos')
    .setLabel('Prefixo do bot')
    .setStyle(TextInputStyle.Short)
    .setValue('!')
    .setRequired(true);

  const row = new ActionRowBuilder<TextInputBuilder>().addComponents(
    channelAdm,
  );
  const row2 = new ActionRowBuilder<TextInputBuilder>().addComponents(
    chennelCreateCampaign,
  );
  const row3 = new ActionRowBuilder<TextInputBuilder>().addComponents(prefix);

  return new ModalBuilder()
    .setCustomId('init_server')
    .setTitle('Configurar RPG Master')
    .addComponents(row, row2, row3);
}
