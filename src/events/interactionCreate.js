module.exports = {
    name: 'interactionCreate',
    async execute(interaction, services) {
        console.log(`🔍 Interaction received: ${interaction.type} - ${interaction.commandName || 'N/A'}`);
        
        const { commandsMap } = require('../commands');
        
        if (interaction.isChatInputCommand()) {
            const command = commandsMap.get(interaction.commandName);
            console.log(`📝 Executing command: /${interaction.commandName}`);

            if (!command) {
                console.error(`❌ Command ${interaction.commandName} tidak ditemukan.`);
                if (!interaction.replied) {
                    await interaction.reply({ 
                        content: '❌ Command tidak ditemukan!', 
                        ephemeral: true 
                    });
                }
                return;
            }

            try {
                console.log(`⏳ Executing command: /${interaction.commandName}`);
                await command.execute(interaction, services);
                console.log(`✅ Command /${interaction.commandName} executed successfully`);
            } catch (error) {
                console.error(`❌ Error executing command /${interaction.commandName}:`, error);
                if (!interaction.replied && !interaction.deferred) {
                    try {
                        await interaction.reply({ 
                            content: '❌ Terjadi error saat menjalankan command!', 
                            ephemeral: true 
                        });
                    } catch (replyError) {
                        console.error('❌ Error sending error reply:', replyError);
                    }
                }
            }
        } else if (interaction.isAutocomplete()) {
            const command = commandsMap.get(interaction.commandName);
            console.log(`🔍 Autocomplete for: /${interaction.commandName}`);

            if (!command || !command.autocomplete) {
                console.log(`⚠️ No autocomplete handler for /${interaction.commandName}`);
                return;
            }

            try {
                await command.autocomplete(interaction);
                console.log(`✅ Autocomplete for /${interaction.commandName} completed`);
            } catch (error) {
                console.error(`❌ Error in autocomplete for /${interaction.commandName}:`, error);
            }
        }
    }
};
