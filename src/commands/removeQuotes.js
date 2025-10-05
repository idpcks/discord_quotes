const { SlashCommandBuilder } = require('discord.js');
const { hasAdminPermission } = require('../utils/validators');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('remove-quotes')
        .setDescription('Hapus jadwal quotes harian'),

    async execute(interaction, services) {
        const { storageService, cronService } = services;

        if (!hasAdminPermission(interaction.memberPermissions)) {
            return await interaction.reply({ 
                content: '❌ Kamu harus menjadi Administrator untuk menggunakan command ini!', 
                ephemeral: true 
            });
        }

        if (!storageService.hasQuotesSettings(interaction.guildId)) {
            return await interaction.reply({ 
                content: '❌ Tidak ada jadwal quotes yang aktif di server ini!', 
                ephemeral: true 
            });
        }

        storageService.removeQuotesSettings(interaction.guildId);
        cronService.removeCronJob(interaction.guildId);
        
        await interaction.reply('✅ Jadwal quotes harian telah dihapus!');
    }
};
