const express = require("express");
const bodyParser = require("body-parser");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
app.use(bodyParser.json());

// BOT TOKEN
const TOKEN =
  process.env.TELEGRAM_BOT_TOKEN ||
  "8456869490:AAG697NMJTw9aA1YXuPg6clsaslq8wleZuU";

const bot = new TelegramBot(TOKEN);

// 🔀 Rastgele User‑Agent Üretici
function randomUserAgent() {
  const browsers = ["Chrome", "Firefox", "Safari", "Edge"];
  const osList = [
    "Windows NT 10.0; Win64; x64",
    "Windows NT 11.0; Win64; x64",
    "Macintosh; Intel Mac OS X 13_5",
    "X11; Linux x86_64",
    "Linux; Android 14; Pixel 8",
    "Linux; Android 13; SM-S918B",
    "iPhone; CPU iPhone OS 17_5 like Mac OS X"
  ];

  const browser = browsers[Math.floor(Math.random() * browsers.length)];
  const os = osList[Math.floor(Math.random() * osList.length)];
  const major = Math.floor(Math.random() * 30) + 90;
  const minor = Math.floor(Math.random() * 5000);

  if (browser === "Chrome" || browser === "Edge") {
    return `Mozilla/5.0 (${os}) AppleWebKit/537.36 (KHTML, like Gecko) ${browser}/${major}.0.${minor}.0 Safari/537.36`;
  }

  if (browser === "Firefox") {
    return `Mozilla/5.0 (${os}; rv:${major}.0) Gecko/20100101 Firefox/${major}.0`;
  }

  // Safari
  return `Mozilla/5.0 (${os}) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${major}.0 Safari/605.1.15`;
}

// 🤖 Komutlar
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "👋 Merhaba!\n/useragent → 1 tane\n/useragents → 10 tane rastgele user‑agent"
  );
});

bot.onText(/\/useragent/, (msg) => {
  bot.sendMessage(msg.chat.id, randomUserAgent());
});

bot.onText(/\/useragents/, (msg) => {
  const list = Array.from({ length: 10 }, () => randomUserAgent()).join("\n\n");
  bot.sendMessage(msg.chat.id, list);
});

// 🌐 Webhook
app.post(`/webhook/${TOKEN}`, (req, res) => {
  bot.processUpdate(req.body);
  res.sendStatus(200);
});

// Test
app.get("/", (req, res) => {
  res.send("User‑Agent Bot çalışıyor 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server aktif:", PORT);
});
