const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('random-quote')
        .setDescription('Dapatkan quote random sekarang'),

    async execute(interaction, services) {
        try {
            const { quoteService } = services;
            console.log('🎲 Executing random quote command');
            await quoteService.sendRandomQuote(interaction);
        } catch (error) {
            console.error('Error in random quote command:', error);
            if (!interaction.replied) {
                await interaction.reply({ 
                    content: '❌ Terjadi error saat mengambil random quote!', 
                    ephemeral: true 
                });
            }
        }
    }
};
