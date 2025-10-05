const setupQuotes = require('./setupQuotes');
const removeQuotes = require('./removeQuotes');
const testQuotes = require('./testQuotes');
const quotesInfo = require('./quotesInfo');
const randomQuote = require('./randomQuote');
const quotesByTag = require('./quotesByTag');
const help = require('./help');

// Export semua commands
const commands = [
    setupQuotes,
    removeQuotes,
    testQuotes,
    quotesInfo,
    randomQuote,
    quotesByTag,
    help
];

// Export commands data untuk registrasi
const commandsData = commands.map(command => command.data.toJSON());

// Export commands map untuk handler
const commandsMap = new Map();
commands.forEach(command => {
    commandsMap.set(command.data.name, command);
});

module.exports = {
    commands,
    commandsData,
    commandsMap
};
