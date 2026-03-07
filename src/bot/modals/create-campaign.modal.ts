import {
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} from 'discord.js';

export function createCampaignModal() {
  const title = new TextInputBuilder()
    .setCustomId('title')
    .setLabel('Título')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const theme = new TextInputBuilder()
    .setCustomId('theme')
    .setLabel('Tema')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const row1 = new ActionRowBuilder<TextInputBuilder>().addComponents(title);
  const row2 = new ActionRowBuilder<TextInputBuilder>().addComponents(theme);

  return new ModalBuilder()
    .setCustomId('create-campaign')
    .setTitle('Criar campanha')
    .addComponents(row1, row2);
}
