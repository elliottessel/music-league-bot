import pkg from 'discord.js';
const { Client, GatewayIntentBits } = pkg;
import "dotenv/config";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("clientReady", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);

client.once("clientReady", async () => {
        console.log(`Logged in as ${client.user.tag}`);
      
        const channel = await client.channels.fetch(process.env.CHANNEL_ID);
        channel.send("👋 Hello! Bot is online.");
      });