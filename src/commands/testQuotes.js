const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('test-quotes')
        .setDescription('Test kirim quotes sekarang'),

    async execute(interaction, services) {
        try {
            const { quoteService } = services;
            console.log('🧪 Executing test quotes command');
            await quoteService.sendTestQuote(interaction);
        } catch (error) {
            console.error('Error in test quotes command:', error);
            if (!interaction.replied) {
                await interaction.reply({ 
                    content: '❌ Terjadi error saat test quotes!', 
                    ephemeral: true 
                });
            }
        }
    }
};
