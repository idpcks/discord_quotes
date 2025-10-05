const cron = require('node-cron');
const config = require('../config/config');

/**
 * Service untuk mengelola cron jobs
 */
class CronService {
    constructor(quoteService) {
        this.quoteService = quoteService;
        this.jobs = new Map(); // Format: { guildId: cronJob }
    }

    /**
     * Setup cron job untuk guild
     * @param {string} guildId - Guild ID
     * @param {string} time - Waktu dalam format HH:MM
     * @param {Object} settings - Settings object dengan channelId dan time
     */
    setupCronJob(guildId, time, settings) {
        // Hapus job lama jika ada
        if (this.jobs.has(guildId)) {
            this.jobs.get(guildId).destroy();
        }

        const [hours, minutes] = time.split(':');
        const cronExpression = `${minutes} ${hours} * * *`; // Setiap hari
        
        const job = cron.schedule(cronExpression, () => {
            console.log(`Menjalankan cron job untuk guild ${guildId} pada ${time}`);
            this.quoteService.sendDailyQuote(guildId, settings);
        }, {
            timezone: config.TIMEZONE
        });
        
        this.jobs.set(guildId, job);
        console.log(`✅ Cron job dibuat untuk guild ${guildId} pada ${time} WIB`);
    }

    /**
     * Hapus cron job untuk guild
     * @param {string} guildId - Guild ID
     */
    removeCronJob(guildId) {
        if (this.jobs.has(guildId)) {
            this.jobs.get(guildId).destroy();
            this.jobs.delete(guildId);
            console.log(`✅ Cron job dihapus untuk guild ${guildId}`);
        }
    }

    /**
     * Setup ulang semua cron jobs
     * @param {Map} quotesChannels - Map berisi settings untuk setiap guild
     */
    setupAllCronJobs(quotesChannels) {
        quotesChannels.forEach((settings, guildId) => {
            this.setupCronJob(guildId, settings.time, settings);
        });
    }

    /**
     * Hapus semua cron jobs
     */
    destroyAllJobs() {
        this.jobs.forEach((job, guildId) => {
            try {
                if (job && typeof job.destroy === 'function') {
                    job.destroy();
                } else if (job && typeof job.stop === 'function') {
                    job.stop();
                }
                console.log(`✅ Cron job dihapus untuk guild ${guildId}`);
            } catch (error) {
                console.error(`❌ Error menghapus cron job untuk guild ${guildId}:`, error.message);
            }
        });
        this.jobs.clear();
    }
}

module.exports = CronService;
