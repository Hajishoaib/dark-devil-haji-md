
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("@whiskeysockets/baileys");

const pino = require("pino");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (q) => new Promise(resolve => {
  rl.question(q, resolve);
});

async function startPairing() {
  const number = (await ask("Enter WhatsApp Number with country code: "))
    .replace(/\D/g, "");

  if (!number || number.length < 10) {
    console.log("Invalid WhatsApp number!");
    rl.close();
    return;
  }

  const { state, saveCreds } =
    await useMultiFileAuthState("./sessions");

  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false,
    browser: ["DARK DEVIL HAJI_MD", "Chrome", "1.0.0"]
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "connecting") {
      console.log("Connecting to WhatsApp...");
    }

    if (connection === "open") {
      console.log("WhatsApp Connected Successfully!");
      rl.close();
    }

    if (connection === "close") {
      const code = lastDisconnect?.error?.output?.statusCode;

      if (code !== DisconnectReason.loggedOut) {
        console.log("Connection closed. Restarting...");
        startPairing();
      } else {
        console.log("Session logged out. Pair again.");
      }
    }
  });

  if (!state.creds.registered) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const code = await sock.requestPairingCode(number);
    console.log("\nYOUR PAIRING CODE:", code);
    console.log("WhatsApp > Linked Devices > Link with phone number");
  }
}

startPairing().catch(console.error);
      
