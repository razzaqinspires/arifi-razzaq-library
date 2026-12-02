# 🤖 WA-BOT ESM

Professional modular WhatsApp bot framework built with Node.js ESM and `@whiskeysockets/baileys`.

## Features

- Node.js ESM
- Latest Baileys dependency
- Modular command/plugin loader
- Multi-prefix commands
- Message serializer
- `m.reply()`, `m.react()`, `m.delete()`, `m.download()`
- Group/sender detection
- Multi-file authentication
- Automatic reconnect
- Environment configuration
- Global error handling

## Requirements

- Node.js 20+
- npm
- WhatsApp account

## Installation

```bash
npm install
cp .env.example .env
npm start
```

## Development

```bash
npm run dev
```

## Prefixes

Default:

```text
. ! # $ / ?
```

Examples:

```text
.ping
!ping
#ping
$ping
/ping
?ping
```

## Plugins

Create JavaScript files in `src/plugins/`.

```js
export default {
  name: 'hello',
  command: ['hello', 'hi'],
  tags: ['main'],
  description: 'Say hello',

  async execute(m) {
    await m.reply('Hello World! 👋')
  }
}
```

## Serializer

Common properties:

```text
m.id
m.chat
m.sender
m.fromMe
m.isGroup
m.message
m.text
m.body
m.type
m.pushName
m.prefix
m.command
m.args
m.cmdText
```

Helpers:

```js
await m.reply('Hello')
await m.react('❤️')
await m.delete()
const buffer = await m.download()
```

## Project Structure

```text
wa-bot-esm/
├── src/
│   ├── index.js
│   ├── config.js
│   ├── connection.js
│   ├── serializer.js
│   ├── handler.js
│   ├── lib/logger.js
│   └── plugins/
├── sessions/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Security

Never commit `.env` or WhatsApp session credentials. Use this project only for legitimate automation and comply with applicable WhatsApp terms and policies.

## License

MIT License

Copyright (c) 2026 Razzaq Inspires
