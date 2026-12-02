// src/jobs/quarantine_test_and_repair.js (Versi Superior dengan Sintesis Penuh)
import fs from 'fs/promises';
import path from 'path';
import { exec } from 'child_process';
import util from 'util';
import QAPillar from '../pillars/qa_pillar.js';
import ImmunePillar from '../pillars/immune_pillar.js';
import Auditor from '../pillars/auditor_pillar.js';
import ResourceAgentPillar from '../pillars/resource_agent_pillar.js';
import { addJob } from '../core/jobQueue.js';

const execAsync = util.promisify(exec);
const MAX_REPAIR_ATTEMPTS = 3;

/**
 * Menganalisis dan menginstal dependensi NPM yang hilang dari sebuah blok kode.
 * @param {string} code - Kode sumber untuk dianalisis.
 */
async function analyzeAndInstallDependencies(code) {
  const importRegex =
    /import(?:["'\s]*(?:[\w*{}\n\r\t, ]+)from\s*)?["'\s]*([@\w\s/.-]+)["'\s]/g;
  const dependencies = new Set();
  let match;
  while ((match = importRegex.exec(code)) !== null) {
    if (!match[1].startsWith('.')) {
      // Hanya proses dependensi eksternal
      dependencies.add(match[1].split('/')[0]); // Ambil nama paket utama
    }
  }
  if (dependencies.size === 0) {
    console.log(
      '[Inkubasi] Tidak ada dependensi eksternal baru yang terdeteksi.'
    );
    return; // Tidak ada dependensi eksternal untuk diinstal
  }

  console.log(
    `[Inkubasi] Mendeteksi potensi dependensi: ${[...dependencies].join(', ')}`
  );
  const packageJson = JSON.parse(await fs.readFile('./package.json', 'utf-8'));
  const allDependencies = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };
  let installedNew = false;

  for (const dep of dependencies) {
    // Filter halusinasi atau nama yang tidak valid
    if (
      dep.toLowerCase().includes('lyra') ||
      dep.toLowerCase().includes('razzaq') ||
      dep.length < 2
    ) {
      console.warn(
        `[Inkubasi] Mengabaikan dependensi mencurigakan/halusinasi: ${dep}`
      );
      continue;
    }
    if (!allDependencies[dep]) {
      Auditor.report(
        `[Inkubasi] 🧬 Dependensi baru terdeteksi: \`${dep}\`. Memulai instalasi...`
      );
      await new Promise((resolve, reject) => {
        exec(`npm install ${dep}`, (error, stdout, stderr) => {
          if (error) {
            // Jangan langsung reject, log error tapi lanjutkan
            const errorMsg = `Gagal menginstal \`${dep}\`.\n*Error:* ${stderr || error.message}`;
            console.error(`[Inkubasi] ${errorMsg}`);
            Auditor.report(`[Inkubasi] ⚠️ ${errorMsg}`);
            resolve(); // Tetap resolve agar proses inkubasi berlanjut
          } else {
            Auditor.report(
              `[Inkubasi] ✅ Dependensi \`${dep}\` berhasil diinstal.`
            );
            installedNew = true;
            resolve(stdout);
          }
        });
      });
    }
  }
  if (installedNew) {
    console.log(
      '[Inkubasi] Instalasi dependensi selesai. Disarankan restart setelah fitur lahir.'
    );
  }
}

export default {
  key: 'quarantine_test_and_repair',
  async execute(data) {
    const { featureName, quarantinePath, originalSmsg } = data; // 'sock' tidak lagi diterima
    const sock = global.sock; // Ambil sock global
    let attempts = 0;
    let testsPassed = false;
    let lastErrorStack = null; // Simpan stack trace error terakhir

    Auditor.report(
      `🔬 Memulai siklus inkubasi & pengujian superior untuk prototipe \`${featureName}\`.`
    );

    while (attempts < MAX_REPAIR_ATTEMPTS && !testsPassed) {
      attempts++;
      Auditor.report(
        `[Inkubasi] Mencoba siklus Uji & Perbaiki #${attempts} untuk \`${featureName}\`.`
      );

      try {
        const currentCode = await fs.readFile(quarantinePath, 'utf-8');

        // --- SINTESIS #1: Analisis Sumber Daya & Dependensi ---
        await ResourceAgentPillar.analyzeAndRegisterNewAPIs(currentCode);
        await analyzeAndInstallDependencies(currentCode);
        // --- AKHIR SINTESIS #1 ---

        // --- SINTESIS #2: Pengujian oleh QA Pillar ---
        // Pastikan QAPillar.generateAndRunTests melempar error jika gagal
        await QAPillar.generateAndRunTests(featureName, quarantinePath);
        // --- AKHIR SINTESIS #2 ---

        testsPassed = true;
        Auditor.report(
          `[Inkubasi] ✅ Pengujian untuk \`${featureName}\` LULUS pada percobaan ke-${attempts}.`
        );
      } catch (testError) {
        lastErrorStack = testError.stack; // Simpan stack trace
        Auditor.report(
          `[Inkubasi] ❌ Pengujian untuk \`${featureName}\` GAGAL (Percobaan ${attempts}).\n*Error:* ${testError.message}\nMemulai protokol perbaikan diri...`
        );

        // --- SINTESIS #3: Perbaikan oleh Immune Pillar ---
        // Pastikan ImmunePillar.attemptSelfRepair menerima semua argumen
        const repairSuccess = await ImmunePillar.attemptSelfRepair(
          testError.stack,
          `QA Test Cycle #${attempts} for ${featureName}`,
          { quarantinePath: quarantinePath }, // Kirim path dalam objek data
          sock // Teruskan sock global ke pilar
        );
        // --- AKHIR SINTESIS #3 ---

        if (!repairSuccess) {
          Auditor.report(
            `[Inkubasi] ☢️ Perbaikan diri untuk \`${featureName}\` gagal total setelah percobaan ke-${attempts}. Menghentikan siklus.`
          );
          break; // Keluar dari loop jika perbaikan gagal
        } else {
          Auditor.report(
            `[Inkubasi] ✅ Perbaikan diri untuk \`${featureName}\` berhasil pada percobaan ke-${attempts}. Melanjutkan ke siklus pengujian berikutnya...`
          );
        }
      }
    }

    // --- FASE FINAL: Promosi atau Insinerasi ---
    if (testsPassed) {
      const finalPath = path.join(
        process.cwd(),
        'src',
        'plugins',
        `${featureName}.js`
      );
      try {
        await fs.rename(quarantinePath, finalPath);
        Auditor.report(
          `✨ *KELAHIRAN KEMBALI* ✨\nFitur baru \`${featureName}\` telah lahir dan diintegrasikan ke dalam sistem.`
        );
        if (sock && originalSmsg)
          await sock.sendMessage(originalSmsg.chat, {
            react: { text: '✅', key: originalSmsg.key },
          });
      } catch (moveError) {
        Auditor.report(
          `🔥 *INSINERASI* 🔥\nPrototipe \`${featureName}\` lulus tes, tetapi GAGAL dipindahkan ke direktori plugin. Menghapus file karantina.\n*Error:* ${moveError.message}`
        );
        try {
          await fs.unlink(quarantinePath);
        } catch {} // Coba hapus
        if (sock && originalSmsg)
          await sock.sendMessage(originalSmsg.chat, {
            react: { text: '🔥', key: originalSmsg.key },
          });
      }
    } else {
      Auditor.report(
        `🔥 *INSINERASI* 🔥\nPrototipe \`${featureName}\` gagal melewati ${attempts} siklus protokol inkubasi dan telah dihancurkan.\n*Error Terakhir:*\n\`\`\`${lastErrorStack || 'Tidak ada stack trace'}\`\`\``
      );
      try {
        await fs.unlink(quarantinePath);
      } catch {} // Hapus file yang gagal
      if (sock && originalSmsg)
        await sock.sendMessage(originalSmsg.chat, {
          react: { text: '🔥', key: originalSmsg.key },
        });
    }
  },
};
