const { EmbedBuilder } = require('discord.js');
const config = require('../config/config');

/**
 * Membuat embed untuk quote
 * @param {Object} quote - Quote object dengan text dan author
 * @returns {EmbedBuilder} Discord embed object
 */
function createQuoteEmbed(quote) {
    const colors = config.QUOTE_SETTINGS.colors;
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    return new EmbedBuilder()
        .setColor(randomColor)
        .setTitle(config.QUOTE_SETTINGS.embedTitle)
        .setDescription(`*"${quote.text}"*`)
        .addFields({ name: '✍️ Author', value: quote.author })
        .setFooter({ text: config.QUOTE_SETTINGS.embedFooter })
        .setTimestamp();
}

/**
 * Membuat embed untuk info quotes
 * @param {Object} settings - Settings object dengan channelId dan time
 * @param {Object} channel - Discord channel object
 * @param {number} quotesCount - Total quotes count
 * @returns {EmbedBuilder} Discord embed object
 */
function createInfoEmbed(settings, channel, quotesCount) {
    return new EmbedBuilder()
        .setColor('#5865F2')
        .setTitle('📊 Info Quotes Harian')
        .addFields(
            { name: '📺 Channel', value: `${channel}`, inline: true },
            { name: '⏰ Waktu', value: `${settings.time} WIB`, inline: true },
            { name: '📚 Total Quotes', value: `${quotesCount} quotes`, inline: true }
        )
        .setDescription('Bot akan otomatis mengirim quote inspiratif setiap hari.')
        .setTimestamp();
}

/**
 * Membuat embed untuk setup quotes
 * @param {Object} channel - Discord channel object
 * @param {string} waktu - Waktu dalam format HH:MM
 * @returns {EmbedBuilder} Discord embed object
 */
function createSetupEmbed(channel, waktu) {
    return new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Quotes Harian Berhasil Diatur!')
        .addFields(
            { name: '📺 Channel', value: `${channel}`, inline: true },
            { name: '⏰ Waktu', value: `${waktu} WIB`, inline: true }
        )
        .setDescription('Bot akan mengirim quote inspiratif setiap hari pada waktu yang ditentukan.')
        .setFooter({ text: 'Gunakan /test-quotes untuk test sekarang' })
        .setTimestamp();
}

/**
 * Membuat embed untuk help command
 * @param {number} quotesCount - Total quotes count
 * @returns {EmbedBuilder} Discord embed object
 */
function createHelpEmbed(quotesCount) {
    return new EmbedBuilder()
        .setColor('#5865F2')
        .setTitle('📚 Daftar Command - Quotes Bot')
        .setDescription('Bot untuk mengirim quote inspiratif otomatis setiap hari!')
        .addFields(
            { name: '⚙️ /setup-quotes', value: 'Setup channel dan waktu untuk quotes harian (Admin only)' },
            { name: '🗑️ /remove-quotes', value: 'Hapus jadwal quotes harian (Admin only)' },
            { name: '📊 /quotes-info', value: 'Lihat info jadwal quotes yang aktif' },
            { name: '🧪 /test-quotes', value: 'Test kirim quotes sekarang' },
            { name: '🎲 /random-quote', value: 'Dapatkan random quote sekarang' },
            { name: '🏷️ /quotes-by-tag', value: 'Dapatkan quotes berdasarkan kategori/tag' },
            { name: '❓ /help', value: 'Tampilkan menu ini' }
        )
        .setFooter({ text: `Timezone: WIB (Asia/Jakarta) • Total Quotes: ${quotesCount}` })
        .setTimestamp();
}

module.exports = {
    createQuoteEmbed,
    createInfoEmbed,
    createSetupEmbed,
    createHelpEmbed
};
