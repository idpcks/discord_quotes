/**
 * Service untuk mengelola storage quotes channels
 * Dalam production, gunakan database seperti MongoDB atau PostgreSQL
 */
class StorageService {
    constructor() {
        // Storage untuk channel quotes (gunakan database untuk production)
        this.quotesChannels = new Map(); // Format: { guildId: { channelId, time } }
    }

    /**
     * Simpan settings quotes untuk guild
     * @param {string} guildId - Guild ID
     * @param {Object} settings - Settings object dengan channelId dan time
     */
    setQuotesSettings(guildId, settings) {
        this.quotesChannels.set(guildId, settings);
    }

    /**
     * Ambil settings quotes untuk guild
     * @param {string} guildId - Guild ID
     * @returns {Object|null} Settings object atau null jika tidak ada
     */
    getQuotesSettings(guildId) {
        return this.quotesChannels.get(guildId) || null;
    }

    /**
     * Hapus settings quotes untuk guild
     * @param {string} guildId - Guild ID
     * @returns {boolean} True jika berhasil dihapus
     */
    removeQuotesSettings(guildId) {
        return this.quotesChannels.delete(guildId);
    }

    /**
     * Cek apakah guild memiliki settings quotes
     * @param {string} guildId - Guild ID
     * @returns {boolean} True jika memiliki settings
     */
    hasQuotesSettings(guildId) {
        return this.quotesChannels.has(guildId);
    }

    /**
     * Ambil semua settings quotes
     * @returns {Map} Map berisi semua settings
     */
    getAllQuotesSettings() {
        return this.quotesChannels;
    }

    /**
     * Ambil jumlah guild yang memiliki settings quotes
     * @returns {number} Jumlah guild dengan settings
     */
    getQuotesSettingsCount() {
        return this.quotesChannels.size;
    }
}

module.exports = StorageService;
