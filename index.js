const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
let isMuted = false;
async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('auth');
  const sock = makeWASocket({ auth: state, printQRInTerminal: true });
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', (u) => {
    if (u.connection === 'open') console.log('البوت اشتغل ✅');
  });
  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;
    const from = msg.key.remoteJid;
    const text = (msg.message.conversation || msg.message.extendedTextMessage?.text || "").trim();
    if (isMuted && text !== ":اصحى") return;
    if (text === ":تعريف") await sock.sendMessage(from, { text: "انا بوت للاوامر 👁️" });
    else if (text === ":اوامر") await sock.sendMessage(from, { text: "الأوامر المتاحة:\n:تعريف\n:اوامر\n:اصحى\n:نام يعلق\n:فويس 1\n:فويس 2" });
    else if (text === ":اصحى") { isMuted = false; await sock.sendMessage(from, { text: "منا صاحي اهو\nقول عايز ايه؟؟" }); }
    else if (text === ":نام يعلق") { isMuted = true; await sock.sendMessage(from, { text: "هتكتم حاضر" }); }
    else if (text === ":فويس 1") { await sock.sendMessage(from, { text: "سيب نفسك - للموند 🎧" }); await sock.sendMessage(from, { audio: { url: "https://files.catbox.moe/tj9zrq.mp3" }, mimetype: 'audio/mp4', ptt: true }); }
    else if (text === ":فويس 2") { await sock.sendMessage(from, { text: "متمشيش - ابيوسف و بابلو 🙂💔" }); await sock.sendMessage(from, { audio: { url: "https://files.catbox.moe/sgeqdb.mp3" }, mimetype: 'audio/mp4', ptt: true }); }
  });
}
start();
