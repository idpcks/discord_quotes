# Discord Quotes Bot

Bot Discord untuk mengirim quotes inspiratif harian secara otomatis.

## 🚀 Fitur

- **Quotes Harian Otomatis**: Kirim quotes inspiratif setiap hari pada waktu yang ditentukan
- **API Integration**: Menggunakan ZenQuotes API untuk quotes yang selalu fresh dan beragam
- **Fallback System**: Otomatis menggunakan quotes lokal jika API tidak tersedia
- **Slash Commands**: Interface yang mudah digunakan dengan slash commands
- **Quotes by Category**: Dapatkan quotes berdasarkan kategori/tag
- **Timezone WIB**: Mendukung timezone Asia/Jakarta
- **Admin Controls**: Hanya admin yang bisa mengatur jadwal quotes
- **Random Quotes**: Dapatkan quotes random kapan saja
- **Modular Architecture**: Struktur kode yang terorganisir dan mudah dikembangkan

## 📁 Struktur Project

```
discord_quotes/
├── src/
│   ├── commands/           # Slash commands
│   │   ├── setupQuotes.js
│   │   ├── removeQuotes.js
│   │   ├── testQuotes.js
│   │   ├── quotesInfo.js
│   │   ├── randomQuote.js
│   │   ├── help.js
│   │   └── index.js
│   ├── config/             # Konfigurasi
│   │   └── config.js
│   ├── data/               # Data quotes
│   │   └── quotes.js
│   ├── events/             # Event handlers
│   │   ├── ready.js
│   │   ├── interactionCreate.js
│   │   └── index.js
│   ├── services/           # Business logic
│   │   ├── quoteService.js
│   │   ├── cronService.js
│   │   └── storageService.js
│   ├── utils/              # Utilities
│   │   ├── embedBuilder.js
│   │   └── validators.js
│   └── index.js            # Entry point
├── package.json
├── env.example
└── README.md
```

## 🛠️ Instalasi

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd discord_quotes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   
   File `.env` sudah dibuat. Edit file `.env` dan isi dengan token bot Discord Anda:
   ```
   DISCORD_BOT_TOKEN=your_actual_bot_token_here
   DISCORD_CLIENT_ID=your_actual_client_id_here
   ```
   
   **Cara mendapatkan token bot Discord:**
   1. Pergi ke [Discord Developer Portal](https://discord.com/developers/applications)
   2. Buat aplikasi baru atau pilih aplikasi yang sudah ada
   3. Di tab "Bot", copy token bot
   4. Di tab "General Information", copy Application ID sebagai CLIENT_ID

4. **Jalankan bot**
   ```bash
   npm start
   ```

   Atau untuk development dengan auto-restart:
   ```bash
   npm run dev
   ```

## 🤖 Commands

| Command | Description | Permission |
|---------|-------------|------------|
| `/setup-quotes` | Setup channel dan waktu untuk quotes harian | Admin only |
| `/remove-quotes` | Hapus jadwal quotes harian | Admin only |
| `/quotes-info` | Lihat info jadwal quotes yang aktif | Everyone |
| `/test-quotes` | Test kirim quotes sekarang | Everyone |
| `/random-quote` | Dapatkan random quote sekarang | Everyone |
| `/quotes-by-tag` | Dapatkan quotes berdasarkan kategori/tag | Everyone |
| `/help` | Tampilkan daftar commands | Everyone |

## 🔧 Konfigurasi

### Bot Permissions
Pastikan bot memiliki permissions berikut:
- Send Messages
- Use Slash Commands
- Embed Links
- Read Message History

### Timezone
Bot menggunakan timezone `Asia/Jakarta` (WIB). Untuk mengubah timezone, edit file `src/config/config.js`.

### Quotes API
Bot menggunakan **ZenQuotes API** untuk mendapatkan quotes yang fresh dan beragam. Jika API tidak tersedia, bot akan otomatis menggunakan fallback quotes yang tersimpan di `src/services/apiService.js`.

**API Features:**
- ✅ Random quotes dari berbagai author terkenal
- ✅ Fallback system jika API down
- ✅ Auto-retry mechanism
- ✅ Timeout protection (5 detik)

## 🏗️ Architecture

### Services
- **QuoteService**: Mengelola pengiriman quotes
- **CronService**: Mengelola jadwal cron jobs
- **StorageService**: Mengelola penyimpanan settings (dalam memory)

### Commands
Setiap command adalah modul terpisah dengan:
- `data`: SlashCommandBuilder configuration
- `execute`: Function untuk mengeksekusi command

### Events
Event handlers untuk Discord.js events:
- `ready`: Bot startup
- `interactionCreate`: Handle slash commands

## 🚀 Development

### Menambah Command Baru
1. Buat file baru di `src/commands/`
2. Export object dengan `data` dan `execute`
3. Import di `src/commands/index.js`

### Menambah Event Baru
1. Buat file baru di `src/events/`
2. Export object dengan `name` dan `execute`
3. Import di `src/events/index.js`

### Menambah Service Baru
1. Buat file baru di `src/services/`
2. Export class atau object
3. Import dan inisialisasi di `src/index.js`

## 📝 Notes

- Bot menggunakan in-memory storage. Untuk production, gunakan database seperti MongoDB atau PostgreSQL
- Cron jobs akan di-reset setiap kali bot restart
- Pastikan bot memiliki akses ke channel yang dipilih untuk quotes

## 🤝 Contributing

1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

## 📄 License

ISC License
