import TelegramBot from 'node-telegram-bot-api';
import * as dotenv from 'dotenv';

dotenv.config();

if (!process.env.BOT_TOKEN) {
  console.error('ERROR: BOT_TOKEN is not set in .env file');
  process.exit(1);
}

const TARGET_USERNAME = 'qanax';
const REPLY_MESSAGE = 'Ааа сондай ма Қанеке?';

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.on('message', async (msg) => {
  console.log('📨 New message:');
  console.log(`  Chat ID: ${msg.chat.id}`);
  console.log(`  Chat Type: ${msg.chat.type}`);
  console.log(`  From: ${msg.from?.username || msg.from?.first_name || 'Unknown'}`);
  if ('title' in msg.chat) {
    console.log(`  Group Name: ${msg.chat.title}`);
  }
  if (msg.text) {
    console.log(`  Text: ${msg.text}`);
  }
  console.log('---');

  if (!msg.from || !msg.from.username) return;

  const username = msg.from.username.toLowerCase();
  
  if (username === TARGET_USERNAME) {
    console.log(`✅ Replying to @${TARGET_USERNAME}`);
    await bot.sendMessage(msg.chat.id, REPLY_MESSAGE, {
      reply_to_message_id: msg.message_id
    });
  }
});

bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});

console.log('✅ Bot is running!');
console.log(`📝 Monitoring for messages from @${TARGET_USERNAME}`);

process.once('SIGINT', async () => {
  console.log('\nShutting down...');
  await bot.stopPolling();
  process.exit(0);
});

process.once('SIGTERM', async () => {
  console.log('\nShutting down...');
  await bot.stopPolling();
  process.exit(0);
});
