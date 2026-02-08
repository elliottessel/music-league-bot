client.once("ready", async () => {
        console.log(`Logged in as ${client.user.tag}`);
      
        const channel = await client.channels.fetch(process.env.CHANNEL_ID);
        channel.send("👋 Hello! Bot is online.");
      });