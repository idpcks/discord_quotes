const { SlashCommandBuilder, ChannelType } = require('discord.js');
const { createSetupEmbed } = require('../utils/embedBuilder');
const { validateTimeFormat, hasAdminPermission } = require('../utils/validators');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setup-quotes')
        .setDescription('Setup channel untuk quotes harian')
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('Channel untuk mengirim quotes')
                .setRequired(true)
                .addChannelTypes(ChannelType.GuildText))
        .addStringOption(option =>
            option.setName('waktu')
                .setDescription('Waktu kirim quotes (format: HH:MM, contoh: 08:00)')
                .setRequired(true)),

    async execute(interaction, services) {
        const { storageService, cronService } = services;

        // Cek permission admin
        if (!hasAdminPermission(interaction.memberPermissions)) {
            return await interaction.reply({ 
                content: '❌ Kamu harus menjadi Administrator untuk menggunakan command ini!', 
                ephemeral: true 
            });
        }

        const channel = interaction.options.getChannel('channel');
        const waktu = interaction.options.getString('waktu');
        
        // Validasi format waktu
        if (!validateTimeFormat(waktu)) {
            return await interaction.reply({ 
                content: '❌ Format waktu salah! Gunakan format HH:MM (contoh: 08:00, 15:30)', 
                ephemeral: true 
            });
        }

        // Simpan settings
        const settings = {
            channelId: channel.id,
            time: waktu
        };
        storageService.setQuotesSettings(interaction.guildId, settings);

        // Setup cron job
        cronService.setupCronJob(interaction.guildId, waktu, settings);

        const embed = createSetupEmbed(channel, waktu);
        await interaction.reply({ embeds: [embed] });
    }
};
