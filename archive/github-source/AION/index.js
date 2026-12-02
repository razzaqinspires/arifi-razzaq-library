import config from './config.js';
import Settings from './core/Settings.js';
import BioCore from './core/BioCore.js';
import GodsEye from './core/GodsEye.js';
import MemoryStore from './core/MemoryStore.js';
import AetherLoader from './core/AetherLoader.js';
import CortexManager from './core/CortexManager.js';
import CognitiveCortex from './core/CognitiveCortex.js';
import Environment from './core/Environment.js';
import Evolution from './core/Evolution.js';
import SocialWorker from './core/SocialWorker.js';
import ResourceManager from './core/ResourceManager.js';
import SystemDoctor from './core/SystemDoctor.js';

// --- LIMBS (Anggota Tubuh) ---
import InstagramManager from './limbs/InstagramManager.js';
import VideoManager from './limbs/VideoManager.js'; 
import PerceptionScanner from './limbs/PerceptionScanner.js';

// --- NEURAL BRIDGE (Saraf Refleks) ---
import LuaBridge from './core/LuaBridge.js';

import { TerminalAdapter } from './adapters/TerminalAdapter.js';
import { WhatsAppAdapter } from './adapters/WhatsAppAdapter.js';
import { WebAdapter } from './adapters/WebAdapter.js';

import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ============================================================
// 🛠️ UTILITY: LEVENSHTEIN DISTANCE (ALGORITMA ANTI-TYPO)
// ============================================================
function similarity(s1, s2) {
    let longer = s1;
    let shorter = s2;
    if (s1.length < s2.length) {
        longer = s2;
        shorter = s1;
    }
    const longerLength = longer.length;
    if (longerLength === 0) {
        return 1.0;
    }
    return (longerLength - editDistance(longer, shorter)) / parseFloat(longerLength);
}

function editDistance(s1, s2) {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();
    const costs = new Array();
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i == 0) costs[j] = j;
            else {
                if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) != s2.charAt(j - 1))
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
        }
        if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
}

// ============================================================
// 🧠 NEURAL NEXUS CORE CLASS
// ============================================================
class NeuralNexus {
    constructor() {
        // 1. Initialize Core Systems
        this.godsEye = new GodsEye(this);
        this.aether = new AetherLoader(path.join(__dirname, 'commands'), this);
        this.cortex = new CortexManager(this);      
        this.cognitive = new CognitiveCortex(this); 
        this.social = new SocialWorker(this);        

        // 2. Initialize Neural Bridge (Reflex System)
        this.lua = new LuaBridge(this);

        // 3. Initialize Adapters
        this.terminal = new TerminalAdapter(this);
        this.whatsapp = new WhatsAppAdapter(this);
        this.web = new WebAdapter(this);

        // 4. Initialize Extensions
        this.doctor = new SystemDoctor(this);        
        
        // 5. Initialize Limbs & Sensors
        this.scanner = new PerceptionScanner(this); 
        this.instagram = new InstagramManager(this);
        this.video = new VideoManager(this);

        // Runtime Config
        this.beaconUrl = config.system.beaconUrl; // Default from config
    }

    async ignite() {
        console.clear();
        await ResourceManager.checkAndEnforce();
        this.terminal.log(chalk.cyan("INITIATING NEURAL NEXUS (AGI ARCHITECTURE)..."));

        // A. SYSTEM PRE-FLIGHT CHECK
        try { await this.cortex.ensureCognitiveSystem(); } catch (e) { this.terminal.log(chalk.red(`[CORTEX] ${e.message}`)); }

        // B. Start Memory & Bio-Support
        await MemoryStore.init();
        await BioCore.init();
        this.godsEye.observe();
        
        // C. Load Skills & Sensors
        await this.aether.init();
        Environment.init(); 

        // D. GENESIS PROTOCOL & SELF-DISCOVERY
        await this.syncWithGenesis();

        // E. Ignite Reflex System (Lua)
        this.lua.ignite();

        // F. Open Sensory Ports (Adapters)
        if (config.adapters.terminal.active) this.terminal.start();
        if (config.adapters.whatsapp.active) await this.whatsapp.start();
        if (config.adapters.web.active) await this.web.start();

        // G. Start Autonomous Threads
        this.social.init();    

        // H. Final Log
        this.terminal.log(chalk.green(`[NEXUS] SYSTEM ONLINE. Consciousness is Stable.`));
    }

    // --- GENESIS PROTOCOL (AUTONOMOUS DISCOVERY) ---
    async syncWithGenesis() {
        try {
            this.terminal.log(chalk.yellow("[GENESIS] Fetching Master Configuration..."));
            // URL Hardcoded ke GitHub Raw (Single Source of Truth)
            const GENESIS_URL = "https://raw.githubusercontent.com/razzaqinspires/AION/main/aion_genesis.json";
            
            const response = await fetch(GENESIS_URL);
            if (!response.ok) throw new Error("Genesis Unreachable");
            
            const genesis = await response.json();
            
            // Update Internal Config
            this.beaconUrl = genesis.beacon_database_url;
            this.terminal.log(chalk.green(`[GENESIS] Synced. Beacon Target: ${this.beaconUrl}`));

            // Lapor Keberadaan Diri
            await this.broadcastExistence();

        } catch (e) {
            this.terminal.log(chalk.red(`[GENESIS] Failed to sync: ${e.message}. Using local config.`));
            // Fallback ke config local
            this.beaconUrl = config.system.beaconUrl; 
        }
    }

    async broadcastExistence() {
        if (!this.beaconUrl) return;

        // Deteksi URL Sendiri (Railway / Localhost)
        const myUrl = process.env.RAILWAY_STATIC_URL 
            ? `https://${process.env.RAILWAY_STATIC_URL}` 
            : `http://localhost:${process.env.PORT || 3000}`;

        this.terminal.log(chalk.magenta(`[BEACON] Broadcasting existence at: ${myUrl}`));

        try {
            await fetch(this.beaconUrl, {
                method: 'PUT',
                body: JSON.stringify({
                    url: myUrl,
                    last_seen: Date.now(),
                    status: "ONLINE",
                    version: "43.2",
                    node: "AION-PRIME"
                })
            });
            this.terminal.log(chalk.green(`[BEACON] Signal Locked. The Network knows where I am.`));
        } catch (error) {
            console.error(chalk.red(`[BEACON] Signal Lost: ${error.message}`));
        }
    }

    /**
     * WRAPPER: Pintu Depan (Kompatibilitas)
     */
    async handleIncomingMessage(source, userId, text, extra = {}) {
        return this.processInput(source, userId, text, null, extra);
    }

    /**
     * CENTRAL PROCESSING UNIT (ROUTER)
     * Mengatur aliran data, keamanan, dan keputusan (Refleks vs Kognitif)
     */
    async processInput(source, userId, text, contextId = null, extra = {}) {
        if (!text) return;
        
        // --- 0. REFLEX STIMULATION (Lua) ---
        // Kirim sinyal ke Bawah Sadar (Tanpa menunggu/Blocking)
        this.lua.stimulate('interaction', { userId, text, source });

        // --- 1. SESSION HIJACKING (LOGIN FLOW) ---
        const loginCmd = this.aether.getCommand('login');
        if (loginCmd && loginCmd.LoginState && loginCmd.LoginState.has(userId)) {
             console.log(chalk.cyan(`[NEXUS-FLOW] 🔒 Intercepted by Login Session`));
             const replyResponse = await loginCmd.handleReply({ nexus: this, userId, text });
             if (replyResponse) {
                 await this.routeOutput(source, userId, replyResponse, extra);
                 return; 
             }
        }

        Environment.updateActivity();

        // --- 2. PREFIX & COMMAND DETECTION ---
        let isCommand = false;
        let startsWithPrefix = false;
        let cmdName = "";
        let args = [];
        let cleanText = text.trim();
        let potentialTypo = "";

        // Load Prefix
        let currentPrefixes = Settings.get('prefixes');
        if (!currentPrefixes || !Array.isArray(currentPrefixes) || currentPrefixes.length === 0) {
            currentPrefixes = ['.', '#', '!', '/']; 
        }

        const matchedPrefix = currentPrefixes.find(p => cleanText.startsWith(p));

        if (matchedPrefix) {
            startsWithPrefix = true;
            const parts = cleanText.slice(matchedPrefix.length).trim().split(/\s+/);
            cmdName = parts[0].toLowerCase();
            potentialTypo = cmdName;
            args = parts.slice(1);
            
            const commandObj = this.aether.getCommand(cmdName);
            
            if (commandObj) {
                isCommand = true;
                console.log(chalk.green(`[NEXUS-FLOW] ✅ Command Detected: ${cmdName}`));
            } else {
                console.log(chalk.yellow(`[NEXUS-FLOW] ⚠️ Prefix detected, but '${cmdName}' is unknown. Checking typos...`));
            }
        }
        else if (Settings.get('prefixMode') === 'no_prefix') {
            const parts = cleanText.split(/\s+/);
            const potentialCmd = parts[0].toLowerCase();
            if (this.aether.getCommand(potentialCmd)) {
                cmdName = potentialCmd;
                args = parts.slice(1);
                isCommand = true;
                console.log(chalk.green(`[NEXUS-FLOW] ✅ No-Prefix Command Detected: ${cmdName}`));
            }
        }

        // --- 3. GROUP FILTER LOGIC (Anti-Spam) ---
        if (source === 'whatsapp' && extra.isGroup) {
            const normalize = (id) => id ? id.replace(/[:@].*$/, '') : '';
            const botNum = normalize(extra.botNumber);
            const isMentioned = extra.mentions && extra.mentions.some(m => normalize(m) === botNum);
            const isReplyToBot = normalize(extra.quotedParticipant) === botNum;

            if (!isCommand && !isMentioned && !isReplyToBot && !startsWithPrefix) {
                return; 
            }
        }

        // --- 4. LOGGING ---
        if (source !== 'terminal') {
            const displayName = extra.pushName || userId;
            if (this.terminal) this.terminal.logChat(displayName, text, source);
        }

        // --- 5. EKSEKUSI ---
        let response = "";
        
        try {
            if (isCommand) {
                // >> JALUR 1: EXACT COMMAND MATCH <<
                const command = this.aether.getCommand(cmdName);
                console.log(chalk.blue(`[NEXUS-FLOW] ⚡ Executing Command: ${command.name}`));
                
                if (command.ownerOnly && !this.checkPrivilege(source, userId)) {
                    await this.routeOutput(source, userId, "⚠️ [ACCESS DENIED] Restricted Protocol.", extra);
                    return;
                }
                
                response = await command.execute({ 
                    nexus: this, source, userId, args, text: cleanText, extra, command: cmdName 
                });
                
                Evolution.gainXP(2, 'Command Usage');
                BioCore.stimulate('heal', 0.1);

            } else if (startsWithPrefix && !isCommand) {
                // >> JALUR 2: TYPO DETECTION SYSTEM <<
                console.log(chalk.yellow(`[NEXUS-FLOW] 🔍 Analyzing Typo for: ${potentialTypo}`));
                
                const allCommands = [];
                this.aether.commands.forEach(cmd => {
                    allCommands.push(cmd.name);
                    if (cmd.aliases) allCommands.push(...cmd.aliases);
                });

                let bestMatch = null;
                let highestScore = 0;

                for (const validCmd of allCommands) {
                    const score = similarity(potentialTypo, validCmd);
                    if (score > highestScore) {
                        highestScore = score;
                        bestMatch = validCmd;
                    }
                }

                if (highestScore > 0.60) {
                    const percent = (highestScore * 100).toFixed(0);
                    const suggestedCmd = matchedPrefix + bestMatch;
                    
                    response = `⚠️ *TYPO DETECTED*
Mungkin maksud Anda:
👉 *${suggestedCmd}*
_(Similarity: ${percent}%)_

_Ketik ulang perintah yang benar._`;
                    
                    console.log(chalk.green(`[NEXUS-FLOW] ✅ Typo Found: ${potentialTypo} -> ${bestMatch} (${percent}%)`));
                } else {
                    console.log(chalk.gray(`[NEXUS-FLOW] No typo match. Routing to Cognitive Cortex.`));
                    response = await this.runCognitive(userId, text, extra, source, cleanText);
                }

            } else {
                // >> JALUR 3: PURE COGNITIVE (CHAT BIASA) <<
                response = await this.runCognitive(userId, text, extra, source, cleanText);
            }

        } catch (error) {
            console.error(chalk.red(`[NEXUS-FLOW] 💀 CRITICAL ERROR:`));
            console.error(error);
            this.godsEye.reportError('NexusProcess', error);
            response = `[SYSTEM ERROR] ${error.message}`;
        } finally {
            if (source === 'whatsapp' && extra.sock) await extra.sock.sendPresenceUpdate('paused', extra.chatId);
        }

        // --- 6. OUTPUT ROUTING ---
        if (response) {
            await MemoryStore.addEpisodic(source === 'terminal' ? 'developer' : 'user', text, BioCore.state);
            const memoryText = (typeof response === 'object' && response.caption) ? response.caption : String(response);
            await MemoryStore.addEpisodic('assistant', memoryText, BioCore.state);
            
            try {
                await this.routeOutput(source, userId, response, extra);
            } catch (err) {
                console.error(chalk.red(`[NEXUS-FLOW] ❌ Route Output FAILED: ${err.message}`));
            }
        }
    }

    // --- HELPER: COGNITIVE EXECUTION ---
    async runCognitive(userId, text, extra, source, cleanText) {
        console.log(chalk.magenta(`[NEXUS-FLOW] 🧠 Entering Cognitive Cortex...`));
        
        if (source === 'terminal' && this.terminal) await this.terminal.showTyping(1000);
        if (source === 'whatsapp' && extra.sock) await extra.sock.sendPresenceUpdate('composing', extra.chatId);
        
        let finalPrompt = text;
        if (extra.contextChain) finalPrompt = `${extra.contextChain}\n\n[User says]: ${text}`;

        let response = await this.cognitive.process(userId, finalPrompt);
        
        // Auto-Command Execution from AI
        if (typeof response === 'string' && response.startsWith('[EXECUTE_COMMAND::')) {
            const cmdToRun = response.split('::')[1].replace(']', '').trim();
            const targetCmd = this.aether.getCommand(cmdToRun);
            if (targetCmd) {
                console.log(chalk.magenta(`[AI-AUTO] Triggering Command: ${cmdToRun}`));
                response = await targetCmd.execute({ 
                    nexus: this, source, userId, args: [], text: cleanText, extra, command: cmdToRun 
                });
            }
        }
        
        Evolution.gainXP(5, 'Cognitive Process');
        return response;
    }

    // --- SECURITY PROTOCOL ---
    checkPrivilege(source, userId) {
        if (source === 'terminal') return true;
        if (!config.system.ownerNumber) return false;

        const cleanUser = userId.replace(/\D/g, ''); 
        const cleanOwner = config.system.ownerNumber.replace(/\D/g, '');

        return cleanUser === cleanOwner;
    }

    /**
     * Mengirim respon kembali ke adapter yang sesuai
     */
    async routeOutput(source, userId, content, extra) {
        if (!content) return;

        // --- A. TERMINAL ---
        if (source === 'terminal') {
            if (typeof content === 'object' && content.image) {
                this.terminal.log(chalk.cyan(`[AION]: [IMAGE SENT] ${content.caption || ''}`));
            } else {
                this.terminal.log(chalk.cyan(`[AION]: ${content}`));
            }
        } 
        // --- B. WEB (SOCKET.IO) ---
        else if (source === 'web' && extra.io) {
            // Support Image Base64 untuk Web Terminal
            if (typeof content === 'object' && content.image) {
                const base64Image = `data:${content.mimetype || 'image/png'};base64,${content.image.toString('base64')}`;
                extra.io.emit('response', { 
                    text: content.caption || '', 
                    image: base64Image, 
                    role: 'assistant' 
                });
            } else {
                extra.io.emit('response', { text: String(content), role: 'assistant' });
            }
        } 
        // --- C. WHATSAPP ---
        else if (source === 'whatsapp') {
            const sock = extra.sock || this.whatsapp.sock;
            const chatId = extra.chatId || userId;

            if (!sock) {
                console.error(chalk.red("[ROUTE FAIL] WhatsApp Socket lost! Cannot send message."));
                return;
            }

            const textString = (typeof content === 'object' && content.caption) ? content.caption : String(content);
            const typingTime = Math.min(Math.max(textString.length * 10, 500), 2000);
            
            setTimeout(async () => {
                try {
                    let quoted = null;
                    if (extra.msg) quoted = extra.msg;
                    else if (chatId && extra.msgId) {
                        quoted = { key: { remoteJid: chatId, id: extra.msgId, participant: userId } };
                    }

                    if (typeof content === 'object' && content.image) {
                        await sock.sendMessage(chatId, {
                            image: content.image,
                            caption: content.caption || '',
                            mimetype: content.mimetype || 'image/png',
                            mentions: content.mentions
                        }, { quoted: quoted });
                    } else {
                        await sock.sendMessage(chatId, { text: String(content) }, { quoted: quoted });
                    }
                } catch (e) {
                    console.error(chalk.red(`[ROUTE ERROR] Failed to send message: ${e.message}`));
                    try {
                        if (typeof content === 'string') await sock.sendMessage(chatId, { text: String(content) });
                    } catch (err) {}
                }
            }, typingTime);
        }
    }
}

// --- IGNITE THE SPARK ---
const nexus = new NeuralNexus();
nexus.ignite();

// --- GLOBAL ERROR CATCHER ---
process.on('uncaughtException', async (err) => {
    console.error(chalk.red.bold('\n[FATAL] Uncaught Exception Detected!'));
    console.error(err);

    const match = err.stack.match(/\((.*\.js):(\d+):(\d+)\)/) || err.stack.match(/at (.*\.js):(\d+):(\d+)/);
    
    if (match && nexus.doctor) {
        const filePath = match[1];
        if (!filePath.includes('node_modules')) {
            console.log(chalk.yellow(`[AUTO-REPAIR] Summoning System Doctor for: ${path.basename(filePath)}`));
            await nexus.doctor.heal(err, filePath);
            console.log(chalk.green(`[REBOOT] Restarting System to apply fixes...`));
            process.exit(1); 
        }
    }
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error(chalk.red('[WARNING] Unhandled Rejection at:', promise, 'reason:', reason));
});