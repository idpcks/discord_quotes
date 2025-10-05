const { getRandomQuote, getQuotesCount } = require('../data/quotes');
const { createQuoteEmbed } = require('../utils/embedBuilder');
const config = require('../config/config');

/**
 * Service untuk mengelola quotes
 */
class QuoteService {
    constructor(client) {
        this.client = client;
    }

    /**
     * Mengirim quote harian ke channel
     * @param {string} guildId - Guild ID
     * @param {Object} settings - Settings object dengan channelId dan time
     */
    async sendDailyQuote(guildId, settings) {
        try {
            const channel = await this.client.channels.fetch(settings.channelId);
            if (!channel) {
                console.log(`Channel tidak ditemukan untuk guild ${guildId}`);
                return;
            }

            const quote = await getRandomQuote();
            const embed = createQuoteEmbed(quote);
            
            await channel.send({ 
                content: config.QUOTE_SETTINGS.morningMessage,
                embeds: [embed] 
            });
            
            console.log(`✅ Quote terkirim ke ${channel.name} (${guildId})`);
        } catch (error) {
            console.error(`Error mengirim quote ke guild ${guildId}:`, error);
        }
    }

    /**
     * Mengirim test quote
     * @param {Object} interaction - Discord interaction object
     */
    async sendTestQuote(interaction) {
        await interaction.deferReply();
        
        const quote = await getRandomQuote();
        const embed = createQuoteEmbed(quote);
        
        await interaction.editReply({ 
            content: '🧪 **Test Quote:**',
            embeds: [embed] 
        });
    }

    /**
     * Mengirim random quote
     * @param {Object} interaction - Discord interaction object
     */
    async sendRandomQuote(interaction) {
        await interaction.deferReply();
        
        const quote = await getRandomQuote();
        const embed = createQuoteEmbed(quote);
        await interaction.editReply({ embeds: [embed] });
    }

    /**
     * Mendapatkan total quotes count
     * @returns {Promise<string>} Total quotes count
     */
    async getTotalQuotesCount() {
        return await getQuotesCount();
    }
}

module.exports = QuoteService;
