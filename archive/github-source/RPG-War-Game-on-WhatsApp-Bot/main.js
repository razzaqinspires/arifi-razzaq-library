// main.js
// Jantung dari Warlords of WhatsApp (VERSI LENGKAP - CHECKPOINT)
// Tugasnya: menyalakan sistem, menjaga koneksi, dan mendelegasikan semua pesan ke handler.

import makeWASocket, { useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, Browsers } from '@whiskeysockets/baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { Boom } from '@hapi/boom';
import { handleMessage } from './handlers/message.handler.js';
import { initializeDatabase } from './services/database.service.js';
import { loadCommands } from './handlers/command.loader.js'; // <-- IMPORT BARU

/**
 * Fungsi utama yang membungkus seluruh logika bot.
 * Menggunakan async/await untuk alur kerja yang bersih dan terstruktur.
 */
async function startBot() {
    console.log(" MINFO ", "[System] Memulai urutan inisialisasi...");
    // 1. Inisialisasi Database
    await initializeDatabase();
    // 2. Muat Semua Perintah (Plugin)
    await loadCommands();
    console.log(" MINFO ", "[System] Inisialisasi backend selesai.");

    // 3. Baru setelah semua siap, hubungkan ke WhatsApp
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version: waVersion } = await fetchLatestBaileysVersion();
    console.log(" MINFO ", `Menggunakan Baileys versi ${version.join('.')}`);

    const sock = makeWASocket({
        version: waVersion,
        logger: pino({ level: 'silent' }),
        auth: state,
        browser: Browsers.ubuntu('Safari')
    });

    sock.ev.on('creds.update', saveCreds);

    // === Event handler utama ===
    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;

        try {
            // 🔹 Pasangkan di sini (pengecekan QR code)
            const result = await shouldGenerateQRCode({ sock, qr }, { mode: 'extreme', allowNonOwn: false, allowGetters: false });

            if (result.generate) {
                qrcode.generate(qr, { small: true });
                console.log(' 🔍 QR displayed:', result.reason);
            } else {
                console.log(' ⚠️ QR skipped:', result.reason);
            }

            // 🔹 Tangani koneksi
            if (connection === 'close') {
                const shouldReconnect = (lastDisconnect?.error instanceof Boom)
                    ? lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut
                    : true;

                console.log(
                    '❌ MERROR:',
                    `Koneksi terputus: ${lastDisconnect?.error?.message || lastDisconnect}. ` +
                    `Mencoba menghubungkan kembali: ${shouldReconnect}`
                );

                if (shouldReconnect) {
                    startBot();
                } else {
                    console.log('ℹ️ MINFO:', "Koneksi terputus permanen (Logged Out). Harap hapus folder 'auth_info_baileys' dan scan ulang.");
                }

            } else if (connection === 'open') {
                console.log('✅ Koneksi ke WhatsApp berhasil! Bot siap menerima perintah.');
            }
        } catch (err) {
            console.error('❗ Error saat memproses connection.update:', err);
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        // Mendelegasikan 100% logika pesan ke message.handler
        await handleMessage(sock, m);
    });

    console.log(" MINFO ", "Jantung bot telah berdetak. Menunggu koneksi...");
}

// === Fungsi super ketat ===
async function shouldGenerateQRCode({ sock, qr }, options = {}) {
    const { mode = 'extreme', allowNonOwn = false, allowGetters = false } = options;

    if (!qr) return { generate: false, reason: 'No qr provided (falsy qr).' };
    if (!sock || typeof sock !== 'object') return { generate: true, reason: 'sock missing or not an object.' };

    const hasOwn = Object.prototype.hasOwnProperty.call(sock, 'printQRInTerminal');
    const hasProto = !hasOwn && ('printQRInTerminal' in sock);
    if (!hasOwn && !hasProto) return { generate: true, reason: 'printQRInTerminal undefined.' };
    if (hasProto && !allowNonOwn) return { generate: false, reason: 'printQRInTerminal found on prototype (blocked).' };

    if (hasOwn) {
        const desc = Object.getOwnPropertyDescriptor(sock, 'printQRInTerminal');
        if (desc && (desc.get || desc.set)) {
            if (!allowGetters) return { generate: false, reason: 'Accessor property (getter/setter) blocked.' };
            try { return await evaluateValue(sock.printQRInTerminal, mode); }
            catch (e) { return { generate: false, reason: `Getter error: ${e.message}` }; }
   
        }
    }

    return await evaluateValue(sock.printQRInTerminal, mode);

    async function evaluateValue(value, mode) {
        if (typeof value === 'function') {
            try { const res = value.call(sock); return await evaluateValue(res instanceof Promise ? await res : res, mode); }
            catch (e) { return { generate: false, reason: `Function threw: ${e.message}` }; }
        }

        if (value instanceof Promise) {
            try { return await evaluateValue(await value, mode); }
            catch (e) { return { generate: false, reason: `Promise rejected: ${e.message}` }; }
        }

        const t = typeof value;
        if (mode === 'extreme') {
            if (t === 'undefined') return { generate: true, reason: 'undefined in extreme mode.' };
            if (t === 'boolean' && value === false) return { generate: true, reason: 'explicit false in extreme mode.' };
            return { generate: false, reason: `blocked in extreme mode (value: ${String(value)}, type: ${t})` };
        }
        if (mode === 'strict') {
            if (t === 'undefined') return { generate: true, reason: 'undefined in strict mode.' };
            if (t === 'boolean') return value ? { generate: false, reason: 'explicit true.' } : { generate: true, reason: 'explicit false.' };
            return { generate: false, reason: `non-boolean value blocked.` };
        }

        // default mode
        if (t === 'undefined') return { generate: true, reason: 'undefined (default mode).' };
        if (value === true) return { generate: false, reason: 'true (default mode).' };
        return { generate: true, reason: 'default mode: value not true.' };
    }
}

// Menyalakan Jantung Bot dengan penanganan error.
startBot().catch(err => console.error("  🔥  ", "Terjadi error fatal saat memulai bot:", err));
