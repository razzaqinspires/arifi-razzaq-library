import makeWASocket, {
    DisconnectReason,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    Browsers,
    jidDecode
} from '@whiskeysockets/baileys';
import pino from 'pino';
import readline from 'readline';
import fs from 'fs'; // Diperlukan untuk cek/hapus auth_info

// 1. Impor OBJEK KONFIGURASI
import config from '../config/loader.js';
import setting from '../config/setting.js';

// 2. Impor FUNGSI PEMUAT PLUGIN
import { loadPlugins } from './loader.js';

// 3. Impor HANDLER UTAMA & fungsi load cache JID Dev
import { handleMessage, loadDeveloperJids as loadHandlerDevJids } from './handler.js';

// 4. Impor FUNGSI INISIALISASI & UTILITAS SISTEM LAINNYA
import { initDb, db } from './lib/database.js'; // Impor 'db' untuk shutdown
import * as contactStore from './lib/contacts.js';
import MetadataCache from './lib/metadataCache.js';

// Impor fungsi init DAN shutdown worker
import { initWorkerPool, shutdownWorkerPool } from './workers/index.js';
import { setupWeeklyReports } from './lib/reportGenerator.js';
import { setupVipScheduler } from './lib/vipScheduler.js';

// Impor helper dari functions.js (pastikan path benar)
import { backoffDelay, sleep } from './lib/functions.js';
// Impor fungsi load cache dari withdraw.js (jika masih digunakan)
// import { loadCache as loadWithdrawCache } from './plugins/economy/withdraw.js';

import { serializerMsg } from './lib/serializer.js';
import { normalizeJidList, getWhatsappOnlyJids } from './lib/helper.js';

// --- Variabel Global ---
let sock;
let metadataCache;
let isInitialized = false; // Flag status inisialisasi

// --- Helper CLI ---
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (query) => new Promise((resolve, reject) => {
    // Tambahkan penanganan error jika readline ditutup saat bertanya
    if (rl.closed) {
        return reject(new Error("Readline closed unexpectedly during question"));
    }
    rl.question(query, resolve);
});
let rlClosed = false;
const closeRlOnce = () => {
    if (!rl.closed) {
        try {
            rl.close();
            rlClosed = true;
            // Beri newline agar log berikutnya tidak menimpa prompt
            process.stdout.write('\n');
            console.log("[CORE] Interface input CLI ditutup.");
        } catch (e) {
            // Abaikan error jika sudah ditutup
        }
    }
};

/**
 * Fungsi utama untuk memulai dan menghubungkan bot.
 */
async function connectToWhatsApp() {
    isInitialized = false;
    let usePairingCode = false;
    let authInfo;

    try {
        console.log('[CORE] Memuat state autentikasi...');
        authInfo = await useMultiFileAuthState('baileys_auth_info');
    } catch (e) {
        console.error("[CORE FATAL] Gagal memuat state autentikasi:", e);
        closeRlOnce();
        process.exit(1);
    }
    const { state, saveCreds } = authInfo;

    // Tanya metode koneksi hanya jika belum terdaftar
    if (!state.creds.registered) {
        try {
            const answer = await question('Gunakan Pairing Code? (y/n - default n/QR Code): ');
            usePairingCode = answer.toLowerCase().startsWith('y');
        } catch (askError) {
             console.error("[CORE] Gagal membaca input:", askError);
             closeRlOnce();
             process.exit(1);
        }
        console.log(`[CORE] Menggunakan metode koneksi: ${usePairingCode ? 'Pairing Code' : 'QR Code'}`);
    } else {
         console.log('[CORE] Sesi ditemukan, mencoba login otomatis...');
         usePairingCode = false;
         // Jangan tutup rl dulu, tunggu koneksi open
    }

    // Setup logger & versi Baileys
    const logger = pino({ level: 'silent' }); // Ganti ke 'debug' jika perlu
    const { version, isLatest } = await fetchLatestBaileysVersion();
	console.log(`[CORE] Menggunakan Baileys v${version.join('.')}, latest: ${isLatest}`);
    console.log('[CORE] Menghubungkan ke WhatsApp...');

    // Konfigurasi Socket
    const socketOptions = {
        version,
        logger,
        auth: state,
        printQRInTerminal: undefined,
        browser: usePairingCode ? Browsers.ubuntu('Edge') : Browsers.macOS(config.setting.botName || 'TraineBot'),
        generateHighQualityLinkPreview: true,
        // Sync Full History? (Hati-hati, bisa lambat & makan resource)
        shouldSyncHistoryMessage: () => false,
        // Mark chats sync'd?
        shouldIgnoreJid: (jid) => false,
        ...(usePairingCode ? { pairingCode: true } : {})
    };

    try {
        sock = makeWASocket(socketOptions);
    } catch (socketError) {
        console.error("[CORE FATAL] Gagal membuat instance Baileys:", socketError);
        closeRlOnce();
        process.exit(1);
    }

    // Penanganan Pairing Code (jika dipilih & diperlukan)
    if (usePairingCode && !sock.authState.creds.registered) {
         console.log('[CORE] Meminta nomor telepon untuk Pairing Code...');
         try {
             let phoneNumber = await question('-> Masukkan nomor WhatsApp Anda (diawali 62): ');
             phoneNumber = phoneNumber.replace(/[^0-9]/g, '');
             if (!phoneNumber.startsWith('62') || phoneNumber.length < 10) { throw new Error('Format nomor salah.'); }
             const code = await sock.requestPairingCode(phoneNumber);
             console.log(`[CORE] Kode Pairing Anda: ${code}`);
             console.log('[CORE] Masukkan kode ini di HP Anda (Perangkat Tertaut > Tautkan perangkat).');
         } catch (error) {
             console.error('[CORE] Gagal meminta Pairing Code:', error);
             closeRlOnce();
             process.exit(1);
         }
         // Jangan tutup rl di sini, tunggu koneksi open
    } else if (!usePairingCode && !state.creds.registered) {
        console.log('[CORE] Silakan pindai QR Code...');
    } else if (state.creds.registered) {
        // Jika login otomatis, rl mungkin belum ditutup
        // Tutup setelah delay singkat untuk memastikan tidak ada pertanyaan lain
        setTimeout(closeRlOnce, 1000);
    }

    // --- PENGATURAN EVENT HANDLER ---

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (connection === 'open') {
            await sleep(500); // Tunda sedikit agar log koneksi tidak tumpang tindih
            console.log('\n[CORE] Koneksi WhatsApp berhasil terbuka!');
            closeRlOnce(); // Pastikan rl ditutup setelah konek

            if (!isInitialized) {
                console.log('[CORE] Memulai inisialisasi sistem pasca-koneksi...');
                try {
                    // 1. Inisialisasi dasar (DB, Kontak - bisa lebih awal tapi log di sini)
                    await initDb(); // Pastikan DB siap
                    console.log('[CORE] Database SQLite siap.');
                    await contactStore.load();
                    console.log('[CORE] Contact store siap.');

                    // 2. Muat Cache JID Developer (Penting sebelum loadPlugins)
                    await loadHandlerDevJids();
                    // await loadWithdrawCache(); // Jika withdraw.js masih pakai cache terpisah
                    console.log('[CORE] Cache JID Developer siap.');

                    // 3. Muat Plugins (Sekarang setelah JID Dev & DB siap)
                    await loadPlugins(); // Loader canggih akan menampilkan progress
                    console.log('[CORE] Plugin perintah siap.');

                    // 4. Inisialisasi sistem yg butuh 'sock'
                    metadataCache = new MetadataCache(sock);
                    await metadataCache.load();
                    
                    const context = {
                        config: config, // config dari config/loader.js
                        metadataCache: metadataCache // <-- PASS INSTANCE DI SINI
                        // properti context lain jika ada
                    };
                    
                    global.context = context;

                    console.log('[CORE] Cache Metadata siap.');

                    initWorkerPool();
                    console.log('[CORE] Worker pool siap.');

                    setupWeeklyReports(sock);
                    console.log('[CORE] Penjadwal Laporan siap.');

                    setupVipScheduler(sock);
                    console.log('[CORE] Penjadwal VIP siap.');

                    isInitialized = true;
                    console.log(`\n[CORE] Bot ${config.setting.botName} SIAP DIGUNAKAN.`);
                } catch (initError) {
                     console.error("[CORE FATAL] Gagal inisialisasi pasca-koneksi:", initError);
                     closeRlOnce(); // Tutup rl jika error
                     await sock?.end(new Error('Initialization failed')); // Coba tutup koneksi
                     process.exit(1); // Keluar jika inisialisasi gagal
                }
            } // End if !isInitialized

        } else if (connection === 'close') {
            closeRlOnce();
            isInitialized = false; // Reset status inisialisasi
            const statusCode = (lastDisconnect?.error)?.output?.statusCode;
            const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
            console.log(`[CORE] Koneksi terputus: ${statusCode}, menyambung ulang: ${shouldReconnect}`);
            if (shouldReconnect) {
                // Gunakan backoff yang sudah diimpor
                const delay = backoffDelay(1, 5000, 60000); // Coba lagi antara 5s - 1m
                console.log(`[CORE] Mencoba konek lagi dalam ${Math.round(delay/1000)} detik...`);
                setTimeout(connectToWhatsApp, delay);
            } else {
                console.log('[CORE] Logout terdeteksi. Hapus folder auth_info dan mulai ulang.');
                // Hapus auth_info secara otomatis (opsional)
                try {
                    fs.rmSync('./baileys_auth_info', { recursive: true, force: true });
                    console.log('[CORE] Folder auth_info berhasil dihapus.');
                } catch (rmError) {
                    console.error('[CORE] Gagal menghapus folder auth_info:', rmError);
                }
                process.exit(0); // Keluar dengan bersih
            }
        }

        // Handle QR code (jika masih diperlukan)
        if (!usePairingCode && qr) {
            console.log('[CORE] Pindai QR Code:');
        }
    });

    sock.ev.on('creds.update', saveCreds);

    // Event handler lain
    sock.ev.on('groups.update', async (updates) => {
        await metadataCache.handleGroupUpdate(updates); // <-- Teruskan ke instance
    });
    sock.ev.on('group-participants.update', async (update) => {
        // metadataCache?.handleParticipantUpdate(update);
        await metadataCache.handleParticipantUpdate(update);
    });
    
    let firstTime = true;

    sock.ev.on('messages.upsert', async (m) => {
        if (!isInitialized) {
            // console.log("[CORE] Mengabaikan pesan, bot belum terinisialisasi penuh.");
            return; // ABAIKAN PESAN JIKA BOT BELUM SIAP
        }
        
        const msg = m.messages[0];

        // --- Menyuntikkan Serializer ---
        await serializerMsg(sock, msg);

        // --- Memastikan Hanya Message Yang Lolos ---
        if (!msg.message) return;

        // --- Menangkap Jid Developer ---
        const devJids = await getDeveloperJids();
        const ownerKeys = msg.key.remoteJid
 
        try {
            if (msg.chat !== 'status@broadcast') {
                await sock.sendPresenceUpdate('available', msg.chat);
            }
            await sock.readMessages([msg.key]);
        } catch (presenceError) {
             // Abaikan error presence/read, tidak krusial
             console.warn("[CORE] Gagal update presence/read:", presenceError.message);
        }

        try {
            await handleMessage(sock, msg, context);
            /*if (firstTime && Array.isArray(devJids) && devJids.includes(ownerKeys)) {
                const whatsappJids = getWhatsappOnlyJids(devJids);

                // Kirim pesan hanya ke satu penerima pertama
                if (whatsappJids.length > 0) {
                    await sock.sendMessage(whatsappJids[0], {
                        text: "Berhasil tersambung!"
                    });
                }
            }*/
        } catch (err) {
            console.error('[Handler Error Reporter] ❌ Gagal mengirim laporan error:', err);
            await sock.sendMessage(whatsappJids[0], {
                text: `🚨 FATAL ERROR in Handler: ${e.message}\n\`\`\`${e.stack}\`\`\``
            });
        } finally {
            // Pastikan tidak spam
            firstTime = false;
        }
    });
}

async function getDeveloperJids() {
  // Ambil semua nomor dari daftar owners
  const jids = setting.owners
    .map(pair => pair.numbers) // ambil array "numbers"
    .flat()                    // gabungkan jadi 1 array
    .filter(Boolean);           // hilangkan null / kosong / undefined

  // Hilangkan duplikat jika ada
  const uniqueJids = [...new Set(jids)];

  // Kembalikan array JID developer yang valid
  return uniqueJids;
}

// Handle SIGINT (Ctrl+C) untuk graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n[CORE] Menerima sinyal SIGINT (Ctrl+C). Memulai graceful shutdown...');
    closeRlOnce(); // Tutup input CLI jika masih terbuka

    // 1. Hentikan Worker Pool
    console.log('[CORE] Menghentikan worker pool...');
    await shutdownWorkerPool();

    // 2. Tutup koneksi Baileys
    console.log('[CORE] Menutup koneksi WhatsApp...');
    await sock?.end(new Error('Shutdown requested by SIGINT')); // Gunakan optional chaining (?)

    // 3. [SELESAIKAN TODO] Tutup koneksi Database
    if (db?.close) { // Cek apakah fungsi close ada
        try {
            console.log('[CORE] Menutup koneksi database...');
            await db.close();
            console.log('[CORE] Koneksi database ditutup.');
        } catch (dbCloseError) {
            console.error('[CORE] Error saat menutup database:', dbCloseError);
        }
    }

    console.log('[CORE] Shutdown selesai.');
    process.exit(0); // Keluar dengan bersih
});
