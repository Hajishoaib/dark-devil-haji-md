"engines": {
  "node": ">=20"
},
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("@whiskeysockets/baileys");

const pino = require("pino");

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: "silent" }),
    browser: ["DARK DEVIL HAJI SHOAIB", "Chrome", "1.0.0"]
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "open") {
      console.log("DARK DEVIL HAJI SHOAIB CONNECTED!");
    }

    if (connection === "close") {
      const code = lastDisconnect?.error?.output?.statusCode;

      if (code !== DisconnectReason.loggedOut) {
        startBot();
      } else {
        console.log("WhatsApp logged out. Pair again.");
      }
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg?.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      "";

    if (text.trim().toLowerCase() === ".menu") {
      await sock.sendMessage(from, {
        text: `╭━━〔 ☠ OWNER MENU 〕━━╮
┃ 👑 .owner
┃ 📊 .status
┃ ⚡ .ping
╰━━〔 DARK DEVIL HAJI SHOAIB 〕━━╯`
      });
    }

    if (text.trim().toLowerCase() === ".ping") {
      await sock.sendMessage(from, { text: "Pong! ⚡ DARK DEVIL ONLINE" });
    }

    if (text.trim().toLowerCase() === ".owner") {
      await sock.sendMessage(from, { text: "👑 Owner: DARK DEVIL HAJI SHOAIB" });
    }

    if (text.trim().toLowerCase() === ".status") {
      await sock.sendMessage(from, { text: "Bot backend is running." });
    }
  });
}

startBot().catch(console.error);
