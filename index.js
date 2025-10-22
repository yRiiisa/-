import { Client, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

client.once("ready", () => {
  console.log(`Bot läuft als ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  const originalName = member.displayName || member.user.username;
  const newNick = `SKNDL | ${originalName}`;

  try {
    await member.setNickname(newNick);
    console.log(`Nickname geändert für ${member.user.tag} → ${newNick}`);
  } catch (err) {
    console.error(`Fehler bei ${member.user.tag}:`, err.message);
  }
});

client.login(process.env.TOKEN);
