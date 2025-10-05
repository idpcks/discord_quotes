const axios = require('axios');

/**
 * Service untuk mengambil quotes dari API eksternal
 */
class ApiService {
    constructor() {
        this.baseUrl = 'https://zenquotes.io/api';
        this.fallbackQuotes = [
            { text: "Kesuksesan adalah hasil dari persiapan, kerja keras, dan belajar dari kegagalan.", author: "Colin Powell" },
            { text: "Jangan tunggu. Tidak akan pernah ada waktu yang tepat.", author: "Napoleon Hill" },
            { text: "Masa depan dimulai hari ini, bukan besok.", author: "Pope John Paul II" },
            { text: "Cara terbaik untuk memprediksi masa depan adalah dengan menciptakannya.", author: "Peter Drucker" },
            { text: "Keberhasilan bukanlah kunci kebahagiaan. Kebahagiaan adalah kunci kesuksesan.", author: "Albert Schweitzer" }
        ];
    }

    /**
     * Mengambil random quote dari API
     * @returns {Promise<Object>} Quote object dengan text dan author
     */
    async getRandomQuote() {
        try {
            const response = await axios.get(`${this.baseUrl}/random`, {
                timeout: 2000 // 2 detik timeout
            });
            
            // ZenQuotes API returns array with single quote
            const quote = response.data[0];
            return {
                text: quote.q,
                author: quote.a
            };
        } catch (error) {
            console.error('Error mengambil quote dari API:', error.message);
            return this.getFallbackQuote();
        }
    }

    /**
     * Mengambil quotes berdasarkan tag/kategori
     * @param {string} tag - Tag untuk filter quotes (misal: 'motivational', 'success', 'life')
     * @param {number} limit - Jumlah quotes yang diambil (default: 1)
     * @returns {Promise<Array>} Array of quote objects
     */
    async getQuotesByTag(tag = 'motivational', limit = 1) {
        try {
            // ZenQuotes doesn't support tag filtering, so we'll get random quotes
            const quotes = [];
            for (let i = 0; i < limit; i++) {
                const quote = await this.getRandomQuote();
                quotes.push(quote);
            }
            return quotes;
        } catch (error) {
            console.error(`Error mengambil quotes dengan tag ${tag}:`, error.message);
            return [this.getFallbackQuote()];
        }
    }

    /**
     * Mengambil quotes berdasarkan author
     * @param {string} author - Nama author
     * @param {number} limit - Jumlah quotes yang diambil (default: 1)
     * @returns {Promise<Array>} Array of quote objects
     */
    async getQuotesByAuthor(author, limit = 1) {
        try {
            // ZenQuotes doesn't support author filtering, so we'll get random quotes
            const quotes = [];
            for (let i = 0; i < limit; i++) {
                const quote = await this.getRandomQuote();
                quotes.push(quote);
            }
            return quotes;
        } catch (error) {
            console.error(`Error mengambil quotes dari author ${author}:`, error.message);
            return [this.getFallbackQuote()];
        }
    }

    /**
     * Mengambil daftar tags yang tersedia
     * @returns {Promise<Array>} Array of available tags
     */
    async getAvailableTags() {
        // ZenQuotes doesn't provide tags, return default categories
        return ['motivational', 'success', 'life', 'wisdom', 'inspirational', 'philosophy', 'happiness', 'leadership'];
    }

    /**
     * Mengambil fallback quote jika API tidak tersedia
     * @returns {Object} Fallback quote object
     */
    getFallbackQuote() {
        const randomIndex = Math.floor(Math.random() * this.fallbackQuotes.length);
        return this.fallbackQuotes[randomIndex];
    }

    /**
     * Cek apakah API tersedia
     * @returns {Promise<boolean>} True jika API tersedia
     */
    async isApiAvailable() {
        try {
            await axios.get(`${this.baseUrl}/random`, { timeout: 3000 });
            return true;
        } catch (error) {
            return false;
        }
    }
}

module.exports = ApiService;
