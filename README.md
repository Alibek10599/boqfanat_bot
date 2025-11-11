# Boqfanat Bot

Telegram bot that automatically replies to messages from @qanax with "Ааа сондай ма Қанеке?"

## Setup

1. Create a bot on Telegram:
   - Talk to [@BotFather](https://t.me/botfather)
   - Use `/newbot` command
   - Follow the prompts and save your bot token

2. Configure the bot:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your bot token

3. Add the bot to your group/channel where @qanax posts

## Running

Development mode:
```bash
npm run dev
```

Production:
```bash
npm run build
npm start
```

## How it works

The bot monitors all messages and replies to any message from a user with username `qanax` with the text "Ааа сондай ма Қанеке?"
