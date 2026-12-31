const { Client, GatewayIntentBits, Routes, REST } = require('discord.js');
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const CLIENT_ID = process.env.DISCORD_CLIENT_ID || '1588006490336141477';
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN || 'MTU4ODAwNjQ5MDMzNjE0MTQ3Nw.GjhKzO.EZs88zoOSzrEZXP2f_8Jy7RTRYH3ce5ENVrKPY';
const GUILD_ID = '1581395314848432170';
const STUDENT_ROLE_ID = '1581395315078991997';

const rest = new REST({ version: '10' }).setToken(BOT_TOKEN);

client.once('ready', async () => {
  console.log(`Logged in as ${client.user.tag}`);
  try {
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: [{ name: 'registration', description: 'Register for the student role' }] },
    );
    console.log('Registered /registration command');
  } catch (err) {
    console.error('Failed to register commands:', err);
  }
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'registration') {
    const member = interaction.member;
    try {
      await member.roles.add(STUDENT_ROLE_ID);
      await interaction.reply({ content: 'You have been assigned the student role.', ephemeral: true });
    } catch (err) {
      console.error(err);
      await interaction.reply({ content: 'Failed to assign the student role.', ephemeral: true });
    }
  }
});

client.login(BOT_TOKEN);
