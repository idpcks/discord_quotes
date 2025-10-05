/**
 * Validasi format waktu HH:MM
 * @param {string} time - Waktu dalam format string
 * @returns {boolean} True jika format valid
 */
function validateTimeFormat(time) {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
}

/**
 * Validasi permission administrator
 * @param {Object} memberPermissions - Discord member permissions object
 * @returns {boolean} True jika memiliki permission administrator
 */
function hasAdminPermission(memberPermissions) {
    return memberPermissions.has('Administrator');
}

/**
 * Validasi guild ID
 * @param {string} guildId - Guild ID
 * @returns {boolean} True jika guild ID valid
 */
function isValidGuildId(guildId) {
    return guildId && typeof guildId === 'string' && guildId.length > 0;
}

/**
 * Validasi channel ID
 * @param {string} channelId - Channel ID
 * @returns {boolean} True jika channel ID valid
 */
function isValidChannelId(channelId) {
    return channelId && typeof channelId === 'string' && channelId.length > 0;
}

module.exports = {
    validateTimeFormat,
    hasAdminPermission,
    isValidGuildId,
    isValidChannelId
};
