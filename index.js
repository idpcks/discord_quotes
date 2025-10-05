require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { REST, Routes } = require('discord.js');
const config = require('./src/config/config');
const { commandsData } = require('./src/commands');
const events = require('./src/events');
const QuoteService = require('./src/services/quoteService');
const CronService = require('./src/services/cronService');
const StorageService = require('./src/services/storageService');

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
        console.log(`Token: ${config.TOKEN.substring(0, 10)}...`);
        console.log(`Client ID: ${config.CLIENT_ID}`);
        console.log(`Commands count: ${commandsData.length}`);
        
        const result = await rest.put(
            Routes.applicationCommands(config.CLIENT_ID),
            { body: commandsData }
        );
        
        console.log('Slash commands berhasil didaftarkan!');
        console.log(`Registered commands: ${result.length}`);
        result.forEach(cmd => {
            console.log(`  - /${cmd.name}: ${cmd.description}`);
        });
    } catch (error) {
        console.error('Error mendaftarkan slash commands:', error);
        if (error.code === 50001) {
            console.error('❌ Bot tidak memiliki permission "applications.commands"');
        } else if (error.code === 401) {
            console.error('❌ Token Discord tidak valid');
        } else if (error.code === 403) {
            console.error('❌ Bot tidak memiliki permission untuk mendaftarkan commands');
        }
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
