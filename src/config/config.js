module.exports = {
    // Bot Configuration
    TOKEN: process.env.DISCORD_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE',
    CLIENT_ID: process.env.DISCORD_CLIENT_ID || 'YOUR_CLIENT_ID_HERE',
    
    // Bot Intents
    INTENTS: [
        'Guilds',
        'GuildMessages', 
        'GuildMembers'
    ],
    
    // Timezone
    TIMEZONE: 'Asia/Jakarta',
    
    // Bot Activity
    ACTIVITY: {
        name: 'Quotes Harian 💭',
        type: 'WATCHING'
    },
    
    // Quote Settings
    QUOTE_SETTINGS: {
        colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'],
        embedTitle: '💭 Quote Hari Ini',
        embedFooter: '✨ Tetap semangat dan terus berkembang!',
        morningMessage: '🌟 **Selamat pagi semuanya!** 🌟\nBerikut quote inspiratif untuk hari ini:'
    }
};
