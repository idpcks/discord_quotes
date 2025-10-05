const ApiService = require('../services/apiService');

// Inisialisasi API service
const apiService = new ApiService();

/**
 * Mendapatkan quote random dari API atau fallback
 * @returns {Promise<Object>} Quote object dengan text dan author
 */
async function getRandomQuote() {
    return await apiService.getRandomQuote();
}

/**
 * Mendapatkan quotes berdasarkan tag/kategori
 * @param {string} tag - Tag untuk filter quotes
 * @param {number} limit - Jumlah quotes yang diambil
 * @returns {Promise<Array>} Array of quote objects
 */
async function getQuotesByTag(tag = 'motivational', limit = 1) {
    return await apiService.getQuotesByTag(tag, limit);
}

/**
 * Mendapatkan quotes berdasarkan author
 * @param {string} author - Nama author
 * @param {number} limit - Jumlah quotes yang diambil
 * @returns {Promise<Array>} Array of quote objects
 */
async function getQuotesByAuthor(author, limit = 1) {
    return await apiService.getQuotesByAuthor(author, limit);
}

/**
 * Mendapatkan daftar tags yang tersedia
 * @returns {Promise<Array>} Array of available tags
 */
async function getAvailableTags() {
    return await apiService.getAvailableTags();
}

/**
 * Cek apakah API tersedia
 * @returns {Promise<boolean>} True jika API tersedia
 */
async function isApiAvailable() {
    return await apiService.isApiAvailable();
}

/**
 * Mendapatkan total jumlah quotes (estimasi dari API)
 * @returns {Promise<number>} Estimasi total quotes count
 */
async function getQuotesCount() {
    try {
        const isAvailable = await isApiAvailable();
        return isAvailable ? 'Unlimited (API)' : '5 (Fallback)';
    } catch (error) {
        return '5 (Fallback)';
    }
}

module.exports = {
    getRandomQuote,
    getQuotesByTag,
    getQuotesByAuthor,
    getAvailableTags,
    isApiAvailable,
    getQuotesCount
};
