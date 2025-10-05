require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { REST, Routes } = require('discord.js');
const config = require('./config/config');
const { commandsData } = require('./commands');
const events = require('./events');
const QuoteService = require('./services/quoteService');
const CronService = require('./services/cronService');
const StorageService = require('./services/storageService');

// Buat client Discord
const client = new Client({
    intents: config.INTENTS.map(intent => GatewayIntentBits[intent])
});

// Inisialisasi services
const storageService = new StorageService();
const quoteService = new QuoteService(client);
const cronService = new CronService(quoteService);

// Services object untuk di-pass ke commands dan events
const services = {
    storageService,
    quoteService,
    cronService
};

// Register slash commands
const rest = new REST({ version: '10' }).setToken(config.TOKEN);

(async () => {
    try {
        console.log('Mendaftarkan slash commands...');
        await rest.put(
            Routes.applicationCommands(config.CLIENT_ID),
            { body: commandsData }
        );
        console.log('Slash commands berhasil didaftarkan!');
    } catch (error) {
        console.error('Error mendaftarkan slash commands:', error);
    }
})();

// Register event handlers
events.forEach(event => {
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, services));
    } else {
        client.on(event.name, (...args) => event.execute(...args, services));
    }
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('Shutting down bot...');
    try {
        cronService.destroyAllJobs();
    } catch (error) {
        console.error('Error destroying cron jobs:', error.message);
    }
    client.destroy();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('Shutting down bot...');
    try {
        cronService.destroyAllJobs();
    } catch (error) {
        console.error('Error destroying cron jobs:', error.message);
    }
    client.destroy();
    process.exit(0);
});

// Login bot
client.login(config.TOKEN);
