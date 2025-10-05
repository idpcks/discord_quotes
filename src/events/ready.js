const config = require('../config/config');

module.exports = {
    name: 'ready',
    once: true,
    async execute(client, services) {
        const { cronService, storageService } = services;
        
        console.log(`✅ Bot online sebagai ${client.user.tag}`);
        client.user.setActivity(config.ACTIVITY.name, { type: config.ACTIVITY.type });
        
        // Setup ulang cron jobs jika bot restart
        cronService.setupAllCronJobs(storageService.getAllQuotesSettings());
    }
};
