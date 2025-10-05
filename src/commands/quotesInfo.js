const { SlashCommandBuilder } = require('discord.js');
const { createInfoEmbed } = require('../utils/embedBuilder');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('quotes-info')
        .setDescription('Lihat info jadwal quotes harian'),

    async execute(interaction, services) {
        const { storageService, quoteService } = services;
        const settings = storageService.getQuotesSettings(interaction.guildId);
        
        if (!settings) {
            return await interaction.reply({ 
                content: '❌ Belum ada jadwal quotes yang diatur di server ini!\nGunakan `/setup-quotes` untuk mengatur.', 
                ephemeral: true 
            });
        }

        const channel = await interaction.client.channels.fetch(settings.channelId);
        const quotesCount = await quoteService.getTotalQuotesCount();
        const embed = createInfoEmbed(settings, channel, quotesCount);

        await interaction.reply({ embeds: [embed] });
    }
};
