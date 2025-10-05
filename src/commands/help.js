const { SlashCommandBuilder } = require('discord.js');
const { createHelpEmbed } = require('../utils/embedBuilder');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Tampilkan semua command yang tersedia'),

    async execute(interaction, services) {
        const { quoteService } = services;
        const quotesCount = await quoteService.getTotalQuotesCount();
        const embed = createHelpEmbed(quotesCount);
        await interaction.reply({ embeds: [embed] });
    }
};
