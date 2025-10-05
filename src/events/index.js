const ready = require('./ready');
const interactionCreate = require('./interactionCreate');

// Export semua events
const events = [
    ready,
    interactionCreate
];

module.exports = events;
