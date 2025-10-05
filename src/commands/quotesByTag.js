const { SlashCommandBuilder } = require('discord.js');
const { getQuotesByTag, getAvailableTags } = require('../data/quotes');
const { createQuoteEmbed } = require('../utils/embedBuilder');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('quotes-by-tag')
        .setDescription('Dapatkan quotes berdasarkan kategori/tag')
        .addStringOption(option =>
            option.setName('tag')
                .setDescription('Kategori quotes (motivational, success, life, wisdom, dll)')
                .setRequired(true)
                .setAutocomplete(true))
        .addIntegerOption(option =>
            option.setName('jumlah')
                .setDescription('Jumlah quotes yang diambil (1-5)')
                .setMinValue(1)
                .setMaxValue(5)
                .setRequired(false)),

    async autocomplete(interaction) {
        const focusedOption = interaction.options.getFocused(true);
        
        if (focusedOption.name === 'tag') {
            try {
                const availableTags = await getAvailableTags();
                const filtered = availableTags
                    .filter(tag => tag.toLowerCase().includes(focusedOption.value.toLowerCase()))
                    .slice(0, 25); // Discord limit
                
                await interaction.respond(
                    filtered.map(tag => ({ name: tag, value: tag }))
                );
            } catch (error) {
                console.error('Error getting tags for autocomplete:', error);
                // Fallback tags jika API error
                const fallbackTags = ['motivational', 'success', 'life', 'wisdom', 'inspirational'];
                const filtered = fallbackTags
                    .filter(tag => tag.toLowerCase().includes(focusedOption.value.toLowerCase()))
                    .slice(0, 25);
                
                await interaction.respond(
                    filtered.map(tag => ({ name: tag, value: tag }))
                );
            }
        }
    },

    async execute(interaction, services) {
        try {
            const tag = interaction.options.getString('tag');
            const jumlah = interaction.options.getInteger('jumlah') || 1;

            console.log(`📚 Getting quotes for tag: ${tag}, jumlah: ${jumlah}`);

            // Defer reply untuk menghindari timeout
            await interaction.deferReply();

            const quotes = await getQuotesByTag(tag, jumlah);
            
            if (quotes.length === 0) {
                return await interaction.editReply({ 
                    content: `❌ Tidak ditemukan quotes dengan tag "${tag}"`
                });
            }

            if (quotes.length === 1) {
                const embed = createQuoteEmbed(quotes[0]);
                await interaction.editReply({ 
                    content: `📚 **Quote dengan tag "${tag}":**`,
                    embeds: [embed] 
                });
            } else {
                const embeds = quotes.map(quote => createQuoteEmbed(quote));
                await interaction.editReply({ 
                    content: `📚 **${quotes.length} quotes dengan tag "${tag}":**`,
                    embeds: embeds.slice(0, 10) // Discord limit 10 embeds
                });
            }
        } catch (error) {
            console.error('Error getting quotes by tag:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ 
                    content: '❌ Terjadi error saat mengambil quotes. Coba lagi nanti.', 
                    ephemeral: true 
                });
            } else {
                await interaction.editReply({ 
                    content: '❌ Terjadi error saat mengambil quotes. Coba lagi nanti.'
                });
            }
        }
    }
};
