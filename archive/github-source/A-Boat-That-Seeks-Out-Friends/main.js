// main.js
import makeWASocket, { useMultiFileAuthState, DisconnectReason, Browsers, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import pino from 'pino';
import readline from 'readline';
import qrcode from 'qrcode-terminal';
import fs from 'fs';
import path from 'path';

// Impor komponen inti V3.0
import { config } from './config.js';
import { eventMesh } from './EventMesh.js';
import { ActorManager } from './ActorManager.js';
// import { FaceVerifier } from './FaceVerifier.js';
import { GeoIndex } from './GeoIndex.js';
import { Logger } from './Logger.js';
import { MetamorphicCore } from './MetamorphicCore.js'; //

const logger = pino({ level: 'silent' });
const usePairingCode = process.argv.includes('--pairing-code');

const question = (text) => new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(text, (ans) => {
        rl.close();
        resolve(ans);
    });
});

async function bootstrap() {
    Logger.info(`🚀 [Synapse] Inisialisasi Arsitektur V3.0 (Sentient Social Fabric)...`);

    // 1. Inisialisasi Metamorphic Core
    const core = new MetamorphicCore();
    // (Pendaftaran modul ke core akan kita lewati untuk saat ini demi stabilitas V3,
    // namun infrastrukturnya kini siap jika dibutuhkan kembali)

    // 2. Inisialisasi modul-modul kritis sebelum koneksi
    // await FaceVerifier.initialize(); // Dinonaktifkan sementara untuk fokus pada koneksi

    // 3. Setup koneksi WhatsApp
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const { version } = await fetchLatestBaileysVersion(); // Menggunakan kode koneksi Anda yang berhasil
    const sock = makeWASocket({
        auth: state,
        version,
        logger,
        browser: Browsers.macOS(config.BROWSER_NAME)
    });

    // 4. Inisialisasi Supervisor Aktor dan sistem lainnya
    const geoIndex = new GeoIndex();
    const actorManager = new ActorManager(sock, geoIndex);

    // Mulai pemantauan file
    core.startWatching(); 

    // 5. Logika Pairing Code
    if (usePairingCode && !sock.authState.creds.registered) {
        const phoneNumber = await question('Masukkan nomor WhatsApp Anda (cth: 62812xxxx): ');
        try {
            const code = await sock.requestPairingCode(phoneNumber);
            console.log(`Kode Pairing Anda: ${code}`);
        } catch (error) {
            Logger.error('Gagal membuat pairing code', error);
        }
    }

    // 6. Handler Event Baileys
    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        if (qr && !usePairingCode) {
            console.log('Pindai QR Code ini dengan WhatsApp Anda:');
            qrcode.generate(qr, { small: true });
        }
        if(connection === 'close') {
            const shouldReconnect = (lastDisconnect.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            Logger.warn(`Koneksi ditutup. Menyambungkan kembali? ${shouldReconnect}`, { error: lastDisconnect?.error });
            if(shouldReconnect) {
                bootstrap();
            } else {
                Logger.error('Tidak dapat menyambung kembali. Sesi mungkin sudah logout.');
            }
        } else if(connection === 'open') {
            Logger.info('✅ WhatsApp terkoneksi — Synapse V3.0 aktif.');
        }
    });
    
    // 7. Loop utama pemrosesan pesan
    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        
        // *** PENINGKATAN: Memasang "Penjaga Gerbang" ***
        const senderJid = msg.key.remoteJid;

        // Abaikan pesan dari diri sendiri, pesan tanpa konten, dan pesan dari non-pengguna (seperti status broadcast)
        if (!msg || !msg.message || msg.key.fromMe || !senderJid || !senderJid.endsWith('@s.whatsapp.net')) {
            return;
        }

        // Delegasi total dan satu-satunya ke ActorManager
        actorManager.routeMessage(msg);
    });

    // *** PENINGKATAN: Listener baru khusus untuk update, termasuk polling ***
    sock.ev.on('messages.update', async (updates) => {
        for(const update of updates) {
            if(update.pollUpdates) {
                // Ada update pada sebuah polling
                const pollUpdate = update.pollUpdates[0];
                const voterJid = pollUpdate.voterJid;
                
                if (voterJid) {
                    // Teruskan informasi ini sebagai "pesan" ke Aktor yang memilih
                    // Kita akan menyimulasikan struktur pesan agar Aktor bisa memprosesnya
                    const simulatedMsg = {
                        key: { remoteJid: voterJid },
                        message: {
                            // Kita gunakan 'conversation' untuk membawa pilihan yang dipilih
                            conversation: pollUpdate.selectedOptions[0].name 
                        }
                    };
                    actorManager.routeMessage(simulatedMsg);
                }
            }
        }
    });

    // 8. Handler untuk menyimpan state saat aplikasi ditutup (Ctrl+C)
    process.on('SIGINT', () => { //
        console.log("\nMenyimpan semua state Aktor sebelum keluar...");
        
        // *** PENAMBAHAN BARU: Hentikan interval save ***
        if (actorManager.periodicSaveInterval) {
            clearInterval(actorManager.periodicSaveInterval);
            console.log("Penyimpanan berkala dihentikan.");
        }
        
        actorManager.saveState(); //
        console.log("Penyimpanan selesai. Keluar.");
        process.exit(0);
    });
}

// Menjalankan Aplikasi
bootstrap().catch(error => {
    Logger.error("FATAL BOOTSTRAP ERROR", error);
    process.exit(1);
});
